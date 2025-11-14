"use client";
import { useState, useEffect } from "react";

type Student = {
    id: number,
    name: string,
}

export default function Students() {

    let [students, updateStudents] = useState<Student[]>([]);

    useEffect(() => {
        const myHeaders = new Headers();
        myHeaders.append("x-api-key", process.env.API_KEY!.toString());

        const requestOptions: any = {
            method: "GET",
            headers: myHeaders,
            redirect: "follow"
        };

        fetch(`${process.env.BACKEND_URL}/students`, requestOptions)
            .then((response) => response.json())
            .then((result) => updateStudents(result) )
            .catch((error) => console.error(error));
    }, []);

    return (
        <ul>
            {students.map(student => <li key={student.id}>{student.id} {student.name}</li>)}
        </ul>
    );
}
