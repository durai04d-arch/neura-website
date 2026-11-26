import courseAi from "@/assets/course-ai.jpg";
import courseCloud from "@/assets/course-cloud.jpg";
import courseData from "@/assets/course-data.jpg";
import courseIot from "@/assets/course-iot.jpg";
import courseWeb from "@/assets/course-web.jpg";

import { aiFundamentals } from "./ai-fundamentals";
import { cloudAws } from "./cloud-aws";
import { iotEssentials } from "./iot-essentials";
import { pythonDataScience } from "./python-data-science";
import type { Course } from "./types";
import { webDevelopment } from "./web-development";

export type { Capstone, CodeLanguage, Course, Lesson, QuizQuestion } from "./types";

export const courses: readonly Course[] = [aiFundamentals, iotEssentials, cloudAws, webDevelopment, pythonDataScience];

const courseImages: Record<string, string> = {
  [aiFundamentals.id]: courseAi,
  [iotEssentials.id]: courseIot,
  [cloudAws.id]: courseCloud,
  [webDevelopment.id]: courseWeb,
  [pythonDataScience.id]: courseData,
};

export const getCourse = (courseId: string): Course | undefined => courses.find((course) => course.id === courseId);
export const getCourseImage = (courseId: string): string => courseImages[courseId] ?? courseAi;
