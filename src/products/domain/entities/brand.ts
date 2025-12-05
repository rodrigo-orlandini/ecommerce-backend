import { Entity } from 'src/@core/entity';
import { Id } from 'src/@core/id';
import { InvalidEntityCreationError } from 'src/@shared/error/invalid-entity-creation-error';
import { ValidationResult } from 'src/@shared/types/validation-function';
import { Slug } from '../value-objects/slug';

export interface BrandProps {
  name: string;
  slug: Slug;
  description?: string;
  createdAt: Date;
}

export class Brand extends Entity<BrandProps> {
  constructor(props: BrandProps, id?: Id) {
    const validationResult = Brand.validate(props);

    if (!validationResult.success) {
      throw validationResult.error;
    }

    super(props, id);
  }

  protected static validate(props: BrandProps): ValidationResult {
    const { name, createdAt } = props;

    if (!name || !createdAt) {
      const error = new InvalidEntityCreationError('Brand');

      return { success: false, error };
    }

    return { success: true };
  }

  get name(): string {
    return this.props.name;
  }

  get slug(): Slug {
    return this.props.slug;
  }

  get description(): string | undefined {
    return this.props.description;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }
}
