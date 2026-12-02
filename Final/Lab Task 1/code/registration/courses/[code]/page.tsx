import Link from "next/link";
import { notFound } from "next/navigation";
import { student, initialCourses, MAX_SEATS } from "../../data";

export default async function CourseDetailPage({ params }: {
    params: Promise<{ code: string }>
}) {
    const { code } = await params;

    const course = initialCourses.find(
        (c) => c.code.replace(" ", "-") === code
    );

    if (!course) {
        notFound();
    }

    const eligible = course.prereq.every(
        (p) => student.completed.includes(p)
    );

    const missing = course.prereq.find(
        (p) => !student.completed.includes(p)
    );

    return (
        <main>
            <h1>Course Detail</h1>

            <h2>{course.name}</h2>

            <p>Course Code: {course.code}</p>
            <p>Credits: {course.credits}</p>
            <p>
                Prerequisite: {course.prereq.length === 0
                    ? "None" : course.prereq.join(", ")}
            </p>

            <p>Seats: {course.enrolled} / {MAX_SEATS}</p>

            <p>
                Seat Status: {course.enrolled === MAX_SEATS
                    ? "FULL" : `${MAX_SEATS - course.enrolled} seats left`}
            </p>

            <h2>Eligibility Status</h2>

            {eligible ? (
                <p style={{ color: "green" }}>Eligible</p>
            ) : (
                <p style={{ color: "red" }}>
                    Not eligible: missing {missing}
                </p>
            )}

            <br />

            <Link href="/registration/courses" className="start-button">
                Back to Courses
            </Link>
        </main>
    );
}