'use client'


import Card from "@/components/Card";
import ObjectsService from "@/services/objects.service";
import { ObjectsResponse } from "@/types/objects.type";
import { useQuery } from "@tanstack/react-query";
import { Chicle } from "next/font/google";
import { useState } from "react";
import UpdateProd from "./update";

const CardObject = ({
  props,
  ClickToUpdate,
}: {
  props: ObjectsResponse;
  ClickToUpdate: () => void;
}) => {
  const sup = () => {
    const service = new ObjectsService();
    service.deleteObject(props.id);
  };

  return (
    <Card>
      <h3 className="text-center">{props.name}</h3>
      <hr />

      <div className="flex flex-col justify-between px-1">
        <p>Price : {props.price}</p>
        <p>Stock : {props.stock}</p>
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
        <button
          onClick={ClickToUpdate}
          className="inline-flex items-center justify-center rounded-lg bg-yellow-500 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
        >
          update
        </button>
      </div>
    </Card>
  );
};

const FirstPage = () => {
  const [cible, setCible] = useState("A");
  const [prodToUpdate, setProdToUp] = useState<number>();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["product", cible],
    queryFn: async () => {
      const service = new ObjectsService();

      return service.getObject();
    },
  });

  const clickElementToUpdate = (id: number) => {
    setProdToUp(id);
  };

  if (isLoading) {
    return <p>Chargement en Cours</p>;
  }

  if (isError) {
    return <p>REquete Echouer</p>;
  }

  return (
    <>
      <UpdateProd id={prodToUpdate} />
      <div className=" flex flex-row ga-2 w-full">
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg bg-green-500 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-200 "
          onClick={() => {
            setCible("A");
          }}
        >
          Product A{" "}
        </button>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg bg-yellow-500 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-200 "
          onClick={() => {
            setCible("B");
          }}
        >
          Product B{" "}
        </button>
      </div>
      <div className="my-16 w-full grid grid-cols-3 gap-2">
        {data?.data?.map((item) => (
          <CardObject
            key={item.id}
            props={item}
            ClickToUpdate={() => {
              clickElementToUpdate(item.id);
            }}
          />
        ))}
      </div>
    </>
  );
};


export default FirstPage