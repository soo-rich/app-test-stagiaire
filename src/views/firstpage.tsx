'use client'


import Card from "@/components/Card";
import ObjectsService from "@/services/objects.service";
import { ObjectsResponse } from "@/types/objects.type";
import { useQuery } from "@tanstack/react-query";

const CardObject = (props: ObjectsResponse) => {


  const sup = () => {
    const service = new ObjectsService();
    service.deleteObject(props.id);
  };

  return (
    <Card>
      <h3 className="text-center">{props.title}</h3>
      <hr />

      <div className="flex flex-col justify-between px-1">
        <p>{props.body}</p>
      </div>
      <hr />
      <div
        className={
          "flex flex-1 justify-center align-middle place-content-center place-items-center mt-4 "
        }
      >
        <button
          onClick={sup}
          className="inline-flex items-center justify-center rounded-lg bg-red-500 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
        >
          supprimer moi
        </button>
      </div>
    </Card>
  );
};

const FirstPage = () => {
  const { data } = useQuery({
    queryKey: [],
    queryFn: async () => {
      const service = new ObjectsService();

      return service.getObject();
    },
    retryDelay: 10_000,
  });

  return (
    <div className="my-16 w-full grid grid-cols-3 gap-2">
      {data?.data?.map((item) => (
        <CardObject key={item.id} {...item} />
      ))}
    </div>
  );
};


export default FirstPage