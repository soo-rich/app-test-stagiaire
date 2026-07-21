import * as v from "valibot";

import { ObjectSchema } from "@/schema/object.schema";

export type ObjectsTatbleResponse = ObjectsResponse[];

export type ObjectsResponse = {
  id: string;
  title: string;
  body?: string;
};



export type ObjectDataType = v.InferInput<typeof ObjectSchema>;
