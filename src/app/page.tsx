import Example from './components/Example';
import Example2 from './components/Example2';

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1 className="text-2xl font-bold text-center">Hello World API Demo</h1>
      <Example />
      <Example2 />
    </div>
  );
}
