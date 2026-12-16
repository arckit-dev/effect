import { Schema } from 'effect';

type AnySchema = Schema.ConstraintDecoder<unknown>;

export interface Model<S extends AnySchema> {
  (input: S['Encoded']): S['Type'];
  readonly schema: S;
}

export namespace Model {
  export type TypeOf<M extends Model<AnySchema>> = M extends Model<infer S> ? S['Type'] : never;
  export type EncodedOf<M extends Model<AnySchema>> = M extends Model<infer S> ? S['Encoded'] : never;
}

export const defineModel = <S extends AnySchema>(
  schema: S,
  transform: (input: S['Encoded']) => S['Encoded'] = (input) => input
): Model<S> => Object.assign((input: S['Encoded']): S['Type'] => Schema.decodeSync(schema)(transform(input)), { schema });
