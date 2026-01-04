import { ModeToggle } from "../components/theme-togle";
export default function Home() {
  return (
    <div className="container mx-auto flex items-center justify-between p-5">
      <div>hello from root </div>
      <ModeToggle />
    </div>
  );
}
