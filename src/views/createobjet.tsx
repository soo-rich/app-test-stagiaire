"use client";

import { ObjectSchema } from "@/schema/object.schema";
import ObjectsService from "@/services/objects.service";
import { ObjectDataType } from "@/types/objects.type";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { Controller, useForm } from "react-hook-form";

const CreateForm = () => {
  const { control, handleSubmit } = useForm({
    mode: 'onChange',
    resolver: valibotResolver(ObjectSchema),
    defaultValues: {
      title: "",
      body:"",
      userId: 1
    },
  });

  const SubMit =(data: ObjectDataType)=>{

    const ser = new ObjectsService()

    ser.createObject(data)
  }

  return (
    <form noValidate className={"my-3 flex flex-1 gap-2"} onSubmit={handleSubmit(SubMit)}>
      <Controller
        render={({ field }) => {
          return (
            <div className={"flex flex-col gap-1"}>
              <label htmlFor="name">name</label>
              <input
                {...field}
                type="text"
                placeholder=": Name Ulrih"
                id={"name"}
                className=" border-2 focus:border-4 focus:border-green-500 px-2"
              />
            </div>
          );
        }}
        name={"title"}
        control={control}
      />
      <Controller
        render={({ field }) => {
          return (
            <div className={"flex flex-col gap-1"}>
              <label htmlFor="date">date</label>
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
        name={"body"}
        control={control}
      />

 <button
 type="submit"
        //   onClick={sup}
          className="inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
        >
          ajoute moi
        </button>
      
    </form>
  );
};

export default CreateForm;
