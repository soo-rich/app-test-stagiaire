"use client";


import * as v from "valibot";
import {ObjectSchema} from "@/schema/object.schema";
import ObjectsService from "@/services/objects.service";
import {ObjectDataType} from "@/types/objects.type";
import {valibotResolver} from "@hookform/resolvers/valibot";
import {Controller, useForm} from "react-hook-form";
import {useEffect, useState} from "react";
import {useMutation, useQueryClient} from "@tanstack/react-query";

const CreateForm = () => {
const queryClient  = useQueryClient()
    const [succes, setSeccess] = useState(false);

    const form1 = useForm({
        mode: "onChange",
        resolver: valibotResolver(ObjectSchema),
        defaultValues: {
            name: "",
            price: 10,
            stock: 10,
        },
    });

    const form2 = useForm({
        mode: "onChange",
        resolver: valibotResolver(v.object({test: v.string()})),
        defaultValues: {test: "93939355"},
    });


    const add = useMutation({
        mutationFn: async (data: ObjectDataType) => {
            const ser = new ObjectsService();
            return ser.createObject(data);
        },
        onSuccess: async (data: ObjectDataType) => {
            setSeccess(true);
            await queryClient.invalidateQueries({queryKey: ["product"]})
        },
        onError: async (error: Error) => {
            setSeccess(true)
        }
    })


    const SubMit = (data: ObjectDataType) => {
        add.mutate(data)
    };

    return (
        <>
            <div className={add.isPending? "bg-yellow-500":""}>
                <p>Etat de soumission: {
                    add.isPending?"En Cours":"Pas En Cours"
                }</p>
            </div>

            {succes && (<div className={'text-center bg-green-500 w-full h-6'}>
                <p>
                    Succes
                </p>
            </div>)}   {!succes && (<div className={'text-center bg-red-500 w-full h-6'}>
                <p>
                    Error
                </p>
            </div>)}
            <form
                noValidate
                className={"my-3 flex flex-1 gap-2"}
                onSubmit={form1.handleSubmit(SubMit)}
            >
                <Controller
                    render={({field}) => {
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
                    control={form1.control}
                />
                <Controller
                    render={({field}) => {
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
                    control={form1.control}
                />
                <Controller
                    render={({field}) => {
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
                    control={form1.control}
                />

                <button
                    type="submit"
                    disabled={add.isPending}
                    className="inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                >
                    {add.isPending?"En Cours":"Ajouter Moi"}
                </button>
            </form>
        </>
    );
};

export default CreateForm;
