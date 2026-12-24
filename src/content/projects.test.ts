import { expect, test } from "vitest";
import { getProject, projects } from "./projects";

test("encontra o projeto pelo endereço", () => {
  expect(getProject("lock-easy")?.name).toBe("Lock Easy");
});

test("endereço desconhecido não devolve projeto", () => {
  expect(getProject("x")).toBeUndefined();
});

test("os endereços não se repetem", () => {
  const slugs = projects.map((project) => project.slug);
  expect(new Set(slugs).size).toBe(slugs.length);
});
