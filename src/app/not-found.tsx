import { Button, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-24 sm:py-36">
      <h1 className="text-5xl leading-tight font-semibold tracking-tight sm:text-7xl">Essa página não existe.</h1>
      <p className="mt-6 mb-10 max-w-xl text-xl text-muted">O endereço pode ter mudado. Os projetos estão na página inicial.</p>
      <Button href="/#projetos">Ver projetos</Button>
    </Container>
  );
}
