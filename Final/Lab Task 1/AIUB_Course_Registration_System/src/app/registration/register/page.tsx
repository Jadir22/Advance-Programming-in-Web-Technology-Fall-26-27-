"use client";

import { useState } from "react";
import { student, initialCourses, MAX_CREDITS, MAX_SEATS } from "../data";

type Course = {
    code: string;
    name: string;
    credits: number;
    prereq: string[];
    enrolled: number;
};

function CourseRow({ course, onTake }: {
    course: Course;
    onTake: (course: Course) => void;
}) {
    return (
        <tr>
            <td>{course.code}</td>
            <td>{course.name}</td>
            <td>{course.credits}</td>
            <td>
                {course.prereq.length === 0
                    ? "None" : course.prereq.join(", ")}
            </td>
            <td>{course.enrolled} / {MAX_SEATS}</td>
            <td>
                {course.enrolled === MAX_SEATS ? (
                    <span style={{ color: "red" }}>FULL</span>
                ) : (
                    <span style={{ color: "green" }}>
                        {MAX_SEATS - course.enrolled} seats left
                    </span>
                )}
            </td>
            <td>
                <button onClick={() => onTake(course)}>
                    Take
                </button>
            </td>
        </tr>
    );
}

function RegisteredList({ registered, totalCredits, onDrop }: {
    registered: Course[];
    totalCredits: number;
    onDrop: (course: Course) => void;
}) {
    return (
        <div className="registered-panel">
            <h2>Registered Courses</h2>

            {registered.length === 0 ? (
                <p>No courses registered.</p>
            ) : (
                <ul>
                    {registered.map((c) => (
                        <li key={c.code}>
                            <p>{c.code} - {c.name}</p>
                            <p>
                                {c.credits} cr
                                <button
                                    className="drop-button"
                                    onClick={() => onDrop(c)}
                                >
                                    Drop
                                </button>
                            </p>
                        </li>
                    ))}
                </ul>
            )}

            <h2>Total credits: {totalCredits} / {MAX_CREDITS}</h2>
        </div>
    );
}

export default function RegisterPage() {
    const [courses, setCourses] = useState<Course[]>(initialCourses);
    const [registered, setRegistered] = useState<Course[]>([]);
    const [message, setMessage] = useState("");
    const [messageColor, setMessageColor] = useState("green");

    const totalCredits = registered.reduce(
        (sum, c) => sum + c.credits, 0
    );

    function takeCourse(course: Course) {
        setMessageColor("red");

        // Rule 1: No duplicate
        if (registered.some((c) => c.code === course.code)) {
            setMessage(`You have already taken ${course.code}.`);
            return;
        }

        // Rule 2: Prerequisite check
        const missing = course.prereq.find(
            (p) => !student.completed.includes(p)
        );

        if (missing) {
            setMessage(`Cannot take ${course.code}. Prerequisite not completed: ${missing}.`);
            return;
        }

        // Rule 3: Seat limit
        if (course.enrolled >= MAX_SEATS) {
            setMessage(`${course.code} is FULL (40/40).`);
            return;
        }

        // Rule 4: Credit limit
        if (totalCredits + course.credits > MAX_CREDITS) {
            setMessage(`Cannot take ${course.code}. Credit limit is 17 (you have ${totalCredits} cr).`);
            return;
        }

        setRegistered([...registered, course]);

        setCourses(courses.map((c) =>
            c.code === course.code
                ? { ...c, enrolled: c.enrolled + 1 }
                : c
        ));

        setMessageColor("green");
        setMessage(`${course.code} registered successfully.`);
    }

    function dropCourse(course: Course) {
        setRegistered(registered.filter(
            (c) => c.code !== course.code
        ));

        setCourses(courses.map((c) =>
            c.code === course.code
                ? { ...c, enrolled: c.enrolled - 1 }
                : c
        ));

        setMessageColor("green");
        setMessage(`${course.code} dropped successfully.`);
    }

    return (
        <main>
            <h1>Course Registration</h1>

            <p>Student Name: {student.name}</p>
            <p>Student ID: {student.id}</p>
            <p>Completed Courses: {student.completed.join(", ")}</p>

            <div className="message-area">
                {message && (
                    <p style={{ color: messageColor }}>
                        {message}
                    </p>
                )}
            </div>

            <div className="register-content">
                <div className="offered-list">
                    <h2>Offered Courses</h2>

                    <table>
                        <thead>
                            <tr>
                                <th>Code</th>
                                <th>Course Name</th>
                                <th>Credits</th>
                                <th>Prerequisite</th>
                                <th>Seats</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {courses.map((c) => (
                                <CourseRow
                                    key={c.code}
                                    course={c}
                                    onTake={takeCourse}
                                />
                            ))}
                        </tbody>
                    </table>
                </div>

                <RegisteredList
                    registered={registered}
                    totalCredits={totalCredits}
                    onDrop={dropCourse}
                />
            </div>
        </main>
    );
}