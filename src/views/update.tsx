import { updateSchema } from "@/schema/object.schema";
import ObjectsService from "@/services/objects.service";
import { ObjectsResponse, UpdateDataType } from "@/types/objects.type";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

type Props = {
  id?: number;
};

const UpdateProd = ({ id }: Props) => {
// const UpdateProd = () => {

// const {id} = useParams()

    const queryClient  = useQueryClient()
  const { data } = useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      // if (!id) return null
      const ser = new ObjectsService();
      return ser.getObjectOne(id!);
    },
    enabled: !!id,
  });

  const update = useMutation({
    mutationFn: async (data: UpdateDataType) => {
      const ser = new ObjectsService();
      return ser.updateProd(id!, data);
    },
    onSuccess: async () => {
      toast.success("Produit mis ajours");
        await queryClient.invalidateQueries({queryKey: ["product"]})
    },
    onError: () => {
      toast.error("Produit echouer");
    },
  });

  const { handleSubmit, control, setValue, formState: {errors} } = useForm({
    resolver: valibotResolver(updateSchema),
    mode: "onChange",
    defaultValues: {
      name: data?.name,
      price: data?.price,
      stock: data?.stock,
    },
  });

  const SubMit = (data: UpdateDataType) => {
    update.mutate(data);
  };

  useEffect(() => {
    if (data) {
      setValue("name", data?.name);
      setValue("price", data?.price);
      setValue("stock", data?.stock);
    }
  }, [id, data]);

   useEffect(() => {
   console.log(errors)
  }, [errors]);

  if (!id) {
    return null;
  }

  return (
    <>
      <h1 className="text-2xl font-bold text-center">Update</h1>

      <form
        noValidate
        className={"my-3 flex flex-1 gap-2"}
        onSubmit={handleSubmit(SubMit)}
      >
        <Controller
          render={({ field }) => {
            return (
              <input
                {...field}
                type="text"
                placeholder=": Name Ulrih"
                id={"name"}
                className=" border-2 focus:border-4 focus:border-green-500 px-2"
              />
            );
          }}
          name={"name"}
          control={control}
        />
        <Controller
          render={({ field }) => {
            return (
              <div className={"flex flex-col gap-1"}>
                <label htmlFor="date">Stock</label>
                <input
                  {...field}
                  type="number"
                  placeholder="100"
                  id={"date"}
                  className=" border-2 focus:border-4 focus:border-green-500 px-2"
                />
              </div>
            );
          }}
          name={"price"}
          control={control}
        />
        <Controller
          render={({ field }) => {
            return (
              <div className={"flex flex-col gap-1"}>
                <label htmlFor="date">Stock</label>
                <input
                  {...field}
                  type="number"
                  placeholder="100"
                  id={"date"}
                  className=" border-2 focus:border-4 focus:border-green-500 px-2"
                />
              </div>
            );
          }}
          name={"stock"}
          control={control}
        />

        <button
          type="submit"
          disabled={update.isPending}
          className="inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
        >
          {update.isPending ? "En Cours" : "met moi à jour"}
        </button>
      </form>
    </>
  );
};

export default UpdateProd;
