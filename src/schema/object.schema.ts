import * as v from "valibot";

export const ObjectSchema = v.object({
  name: v.pipe(
    v.string("Au Chef, je veux du String"),
    v.minLength(2, "au moins deux car"),
  ),
  price: v.number(),
  stock: v.pipe(v.number(), v.minValue(10, "error number < 10")),
});

export const updateSchema = v.partial(ObjectSchema);


