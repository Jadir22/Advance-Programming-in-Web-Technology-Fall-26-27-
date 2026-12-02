import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function RegistrationPage() {
    return (
        <main>
            <h1>AIUB Course Registration System</h1>

            <h2>Welcome, {student.name}</h2>

            <p>Student ID: {student.id}</p>
            <p>Completed Courses: {student.completed.join(", ")}</p>

            <h2>Registration Rules</h2>

            <ol>
                <li>A course cannot be taken twice.</li>
                <li>All prerequisites must be completed.</li>
                <li>A course can have a maximum of {MAX_SEATS} students.</li>
                <li>A student can take a maximum of {MAX_CREDITS} credits.</li>
            </ol>

            <Link className="start-button" href="/registration/register">
                Start Registration
            </Link>
        </main>
    );
}