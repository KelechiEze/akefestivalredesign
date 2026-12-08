import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /book-quiz  ·  What's On → Book Quiz
  Replaces: https://akefestival.org/book-quiz/
*/
const route = routes.bookQuiz;

export const metadata: Metadata = { title: route.title };

export default function BookQuizPage() {
  return <PagePlaceholder route={route} />;
}
