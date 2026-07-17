'use client'


import Card from "@/components/Card";
import ObjectsService from "@/services/objects.service";
import { ObjectsResponse } from "@/types/objects.type";
import { useQuery } from "@tanstack/react-query";

const CardObject = (props: ObjectsResponse) => {
  return (
    <Card>
      <h3 className="text-center">{props.name}</h3>
      <hr />

      <div className="flex flex-col justify-between px-1">
        {props.data &&
          Object.entries(props.data).map(([key, val], idx) => {
            const valToString = val.toLocaleString();
            const text =
              valToString.length > 10
                ? valToString.substring(0, 11).concat("...")
                : valToString;

            return (
              <div key={idx} className="flex flex-row justify-between">
                <span>{key}</span>
                <span>{text}</span>
              </div>
            );
          })}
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