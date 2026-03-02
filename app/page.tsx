import { Suspense } from "react";

import CharactersSkeleton from "./components/Character/Skeleton/charactersGrid";
import EpisodesTable from "./components/Episodes/episodesTable";
import AlertMessage from "./components/Episodes/alertMessage";
import Footer from "./components/Footer/footer";
import TableCharacters from "./components/Table/tableCharacters";

import { getCharacters } from "./services/characters";
interface HomePageProps {
  searchParams: Promise<{
    table1Page: string;
    table2Page: string;
    selectedCharacter1: string;
    selectedCharacter2: string;
  }>;
}

export default async function Home({
  searchParams
}: HomePageProps) {

  const params = await searchParams;

  const table1Page = Number(params.table1Page) || 1;
  const table2Page = Number(params.table2Page) || 1;

  const idCharacter1 = params.selectedCharacter1;
  const idCharacter2 = params.selectedCharacter2;

  const [table1InitialData, table2InitialData] = await Promise.all([
    getCharacters(table1Page),
    getCharacters(table2Page)
  ]);

  return (
    <div >
      <main className="flex pl-2.5 pr-2.5 gap-3 mt-3.5">
        <section className="w-[50%] ">
          <Suspense fallback={<CharactersSkeleton />} >
            <TableCharacters
              title={"Character #1"}
              initialData={table1InitialData}
              keyParam={'table1Page'}
              initialPage={table1Page} />
          </Suspense>
        </section>
        <div className="border" />
        <section className="w-[50%]">
          <Suspense fallback={<CharactersSkeleton />} >
            <TableCharacters
              title={"Character #2"}
              initialData={table2InitialData}
              keyParam={'table2Page'}
              initialPage={table2Page} />
          </Suspense>
        </section>

      </main>
      {
        idCharacter1 && idCharacter2 ? (
          <div className="flex justify-center mt-4">
            <EpisodesTable characterId1={idCharacter1} characterId2={idCharacter2} />
          </div>
        ) : <AlertMessage />
      }
      <footer className="h-16 mt-16">
        <Footer />
      </footer>
    </div>
  );
}
