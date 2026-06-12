import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, ArrowLeft } from 'lucide-react';
import type { GameDetails, GamePayload, Genre } from '../../types';
import { gamesService } from '../../services/gamesService';
import { useToast } from '../../context/ToastContext';

interface GameFormProps {
  genres: Genre[];
  initialData?: GameDetails; // present when editing
  mode: 'create' | 'edit';
}

interface FormErrors {
  name?: string;
  genreId?: string;
  price?: string;
  releaseDate?: string;
}

function validate(values: GamePayload): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Name is required.';
  } else if (values.name.trim().length > 50) {
    errors.name = 'Name must be 50 characters or fewer.';
  }

  if (!values.genreId || values.genreId < 1) {
    errors.genreId = 'Please select a genre.';
  }

  if (values.price === undefined || values.price === null || isNaN(values.price)) {
    errors.price = 'Price is required.';
  } else if (values.price < 1 || values.price > 100) {
    errors.price = 'Price must be between $1 and $100.';
  }

  if (!values.releaseDate) {
    errors.releaseDate = 'Release date is required.';
  }

  return errors;
}

export function GameForm({ genres, initialData, mode }: GameFormProps) {
  const navigate = useNavigate();
  const { toast } = useToast();
  const isEdit = mode === 'edit';

  const [values, setValues] = useState<GamePayload>({
    name: initialData?.name ?? '',
    genreId: initialData?.genreId ?? 0,
    price: initialData?.price ?? ('' as unknown as number),
    releaseDate: initialData?.releaseDate ?? '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Re-populate when initialData loads (async edit scenario)
  useEffect(() => {
    if (initialData) {
      setValues({
        name: initialData.name,
        genreId: initialData.genreId,
        price: initialData.price,
        releaseDate: initialData.releaseDate,
      });
    }
  }, [initialData]);

  const handleChange = (field: keyof GamePayload, value: string | number) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const newErrors = validate({ ...values, [field]: value });
      setErrors((prev) => ({ ...prev, [field]: newErrors[field as keyof FormErrors] }));
    }
  };

  const handleBlur = (field: keyof GamePayload) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const newErrors = validate(values);
    setErrors((prev) => ({ ...prev, [field]: newErrors[field as keyof FormErrors] }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched = Object.fromEntries(
      (Object.keys(values) as Array<keyof GamePayload>).map((k) => [k, true])
    );
    setTouched(allTouched);

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    try {
      setSubmitting(true);
      const payload: GamePayload = {
        ...values,
        price: Number(values.price),
        genreId: Number(values.genreId),
      };

      if (isEdit && initialData) {
        await gamesService.update(initialData.id, payload);
        toast(`"${payload.name}" updated successfully.`, 'success');
      } else {
        const created = await gamesService.create(payload);
        toast(`"${created.name}" added to the catalog!`, 'success');
      }
      navigate('/');
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Something went wrong', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      id="game-form"
      onSubmit={handleSubmit}
      noValidate
      className="card p-6 md:p-8 max-w-lg mx-auto space-y-5"
    >
      {/* Name */}
      <div>
        <label htmlFor="game-name" className="label">
          Game Title <span className="text-rose-400">*</span>
        </label>
        <input
          id="game-name"
          type="text"
          value={values.name}
          onChange={(e) => handleChange('name', e.target.value)}
          onBlur={() => handleBlur('name')}
          className={`input ${errors.name ? 'input-error' : ''}`}
          placeholder="e.g. The Legend of Zelda"
          maxLength={50}
          aria-describedby={errors.name ? 'game-name-error' : undefined}
          aria-invalid={!!errors.name}
        />
        {errors.name && (
          <p id="game-name-error" className="field-error" role="alert">
            {errors.name}
          </p>
        )}
        <p className="text-xs text-slate-500 mt-1">{values.name.length}/50 characters</p>
      </div>

      {/* Genre */}
      <div>
        <label htmlFor="game-genre" className="label">
          Genre <span className="text-rose-400">*</span>
        </label>
        <select
          id="game-genre"
          value={values.genreId}
          onChange={(e) => handleChange('genreId', Number(e.target.value))}
          onBlur={() => handleBlur('genreId')}
          className={`input ${errors.genreId ? 'input-error' : ''}`}
          aria-describedby={errors.genreId ? 'game-genre-error' : undefined}
          aria-invalid={!!errors.genreId}
        >
          <option value={0} disabled>
            Select a genre…
          </option>
          {genres.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
        {errors.genreId && (
          <p id="game-genre-error" className="field-error" role="alert">
            {errors.genreId}
          </p>
        )}
      </div>

      {/* Price */}
      <div>
        <label htmlFor="game-price" className="label">
          Price (USD) <span className="text-rose-400">*</span>
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
            $
          </span>
          <input
            id="game-price"
            type="number"
            min={1}
            max={100}
            step={0.01}
            value={values.price === '' as unknown ? '' : values.price}
            onChange={(e) => handleChange('price', e.target.value === '' ? '' as unknown as number : Number(e.target.value))}
            onBlur={() => handleBlur('price')}
            className={`input pl-7 ${errors.price ? 'input-error' : ''}`}
            placeholder="59.99"
            aria-describedby={errors.price ? 'game-price-error' : undefined}
            aria-invalid={!!errors.price}
          />
        </div>
        {errors.price && (
          <p id="game-price-error" className="field-error" role="alert">
            {errors.price}
          </p>
        )}
      </div>

      {/* Release Date */}
      <div>
        <label htmlFor="game-release-date" className="label">
          Release Date <span className="text-rose-400">*</span>
        </label>
        <input
          id="game-release-date"
          type="date"
          value={values.releaseDate}
          onChange={(e) => handleChange('releaseDate', e.target.value)}
          onBlur={() => handleBlur('releaseDate')}
          className={`input ${errors.releaseDate ? 'input-error' : ''}`}
          aria-describedby={errors.releaseDate ? 'game-date-error' : undefined}
          aria-invalid={!!errors.releaseDate}
        />
        {errors.releaseDate && (
          <p id="game-date-error" className="field-error" role="alert">
            {errors.releaseDate}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button
          type="button"
          id="form-cancel"
          onClick={() => navigate(-1)}
          className="btn-secondary flex-1"
          disabled={submitting}
        >
          <ArrowLeft className="h-4 w-4" />
          Cancel
        </button>
        <button
          type="submit"
          id="form-submit"
          className="btn-primary flex-1"
          disabled={submitting}
        >
          <Save className="h-4 w-4" />
          {submitting ? 'Saving…' : isEdit ? 'Update Game' : 'Add Game'}
        </button>
      </div>
    </form>
  );
}
