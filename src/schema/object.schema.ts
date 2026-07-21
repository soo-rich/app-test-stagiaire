import * as v from "valibot";

export const ObjectSchema = v.object({
  title: v.pipe(
    v.string("Au Chef, je veux du String"),
    v.minLength(2, "au moins deux car"),
  ),
  body: v.pipe(
    v.string("Au Chef, je veux du String"),
    v.minLength(5, "au moins deux car"),
  ),
  userId: v.number(),
});


