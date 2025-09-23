import { useParams } from 'wouter';
import Header from '../components/Header';
import ClassSelection from '../components/ClassSelection';

export default function Classes() {
  const params = useParams();
  const selectedBoard = params.board;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-8">
        <ClassSelection />
      </main>
    </div>
  );
}