import { ExposeProvider } from "@/components/ExposeContext";
import MainClientArea from "@/components/MainClientArea";

export default function Home() {
  return (
    <ExposeProvider>
      <MainClientArea />
    </ExposeProvider>
  );
}
