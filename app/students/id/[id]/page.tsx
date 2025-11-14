"use client";
import { useEffect, useState } from "react";

type StudentData = {
    id?: number;
    name?: string;
    programuvanyaInternetOcinka?: number;
}

export default function StudentById({ params }: { params: any }) {


    let [student, updateStudent] = useState<StudentData>({});

    useEffect(() => {
        params.then(({ id }) => {
            const myHeaders = new Headers();
            myHeaders.append("x-api-key", "very-secret-key");

            const requestOptions:any = {
                method: "GET",
                headers: myHeaders,
                redirect: "follow"
            };

            fetch(`${process.env.BACKEND_URL}/students/id/${id}`, requestOptions)
                .then((response) => response.json())
                .then((result) => updateStudent(result))
                .catch((error) => console.error(error));
        });
    }, [])

    return (
        <div>
            <p>Id: {student.id}</p>
            <p>Name: {student.name}</p>

            <p>Ocinka: {student.programuvanyaInternetOcinka}</p>
        </div>
    )
}