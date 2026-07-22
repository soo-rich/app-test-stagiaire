import * as v from "valibot";

import { ObjectSchema, updateSchema } from "@/schema/object.schema";

export type ObjectsTatbleResponse = ObjectsResponse[];

export type ObjectsResponse = {
  id: number;
  name: string;
  price: number;
  stock: number;
};

export type ObjectDataType = v.InferInput<typeof ObjectSchema>;
export type UpdateDataType = v.InferInput<typeof updateSchema>;
