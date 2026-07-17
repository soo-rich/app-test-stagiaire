import * as v from "valibot";

export const ObjectSchema = v.object({
  name: v.pipe(v.string("Au Chef, je veux du String"), v.minLength(2, "au moins deux car")),
  data: v.record(
  v.string(),
  v.string(),
  'An object is required.'
)
 
});


