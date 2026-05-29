export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-2xl font-bold mb-4">PetAdopt</h1>
      <p className="mb-8 text-gray-600">Autenticación completada con éxito.</p>
      
      <a 
        href="examenapp://" 
        className="px-6 py-3 bg-teal-600 text-white rounded-xl font-bold"
      >
        Continuar en la App
      </a>
    </main>
  );
}