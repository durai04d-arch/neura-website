import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AiFundamentalsLessonOne } from "@/components/learn/ai-fundamentals-lesson-one";

describe("AI Fundamentals Lesson 1 activities", () => {
  it("shows the distinct programming, training, and prediction flows", () => {
    render(<AiFundamentalsLessonOne />);

    expect(
      screen.getByLabelText("Input data plus human-written rules produces an output"),
    ).toBeInTheDocument();
    expect(
      screen.getByLabelText("Training data plus a learning algorithm produces a trained model"),
    ).toBeInTheDocument();
    expect(
      screen.getByLabelText(
        "Prediction uses new input and a trained model to produce predicted output",
      ),
    ).toBeInTheDocument();
  });

  it("demonstrates both false positives and false negatives", () => {
    render(<AiFundamentalsLessonOne />);

    fireEvent.click(screen.getByRole("button", { name: /False positive/ }));
    expect(screen.getByRole("status")).toHaveTextContent("Classification: spam");
    expect(screen.getByRole("status")).toHaveTextContent("I am free after class");

    fireEvent.click(screen.getByRole("button", { name: /False negative/ }));
    expect(screen.getByRole("status")).toHaveTextContent("Classification: normal");
    expect(screen.getByRole("status")).toHaveTextContent("A gift is waiting for you");
  });

  it("renders learner input as text and highlights the matching keyword", () => {
    const { container } = render(<AiFundamentalsLessonOne />);
    const message = screen.getByRole("textbox", { name: "Message to test" });
    fireEvent.change(message, { target: { value: '<img src=x onerror="alert(1)"> free' } });

    expect(container.querySelector("img")).toBeNull();
    expect(screen.getByRole("status").textContent).toContain('<img src=x onerror="alert(1)">');
    expect(screen.getByRole("status").querySelector("mark")).toHaveTextContent("free");
  });

  it("resets the message and keyword", () => {
    render(<AiFundamentalsLessonOne />);
    fireEvent.change(screen.getByRole("textbox", { name: "Rule keyword" }), {
      target: { value: "offer" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));

    expect(screen.getByRole("textbox", { name: "Rule keyword" })).toHaveValue("free");
    expect(screen.getByRole("textbox", { name: "Message to test" })).toHaveValue(
      "A free prize is waiting for you",
    );
  });
});
