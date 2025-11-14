export default async function StudentById({ params }: { params: any }) {
    const { id } = await params;
    return (
        <p>Student by id: {id}</p>
    )
}