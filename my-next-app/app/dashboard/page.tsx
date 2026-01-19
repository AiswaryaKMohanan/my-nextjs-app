import Image from 'next/image';
import LogoutButton from '../components/logoutButton/page';
// import { auth } from '../lib/auth';
export interface Product{
   id: number;
  title: string;
  description: string;
  image: string; // use a URL
}
export default async function Dashboard(){

  // const session = await auth();
  // console.log(session);
  

// const messageres = await fetch('http://localhost:3000/api/hello', {
//   cache: 'no-store',
// });
// const message = await messageres.json()

   const res = await fetch("https://fakestoreapi.com/products", {
    next: { revalidate: 120 }, // ISR: refresh every 30 sec
  });


  const products =await  res.json();
    return<>
    <div className="min-h-screen   bg-cover bg-center"
     >

 <main className="p-6 min-h-screen">
  {/* <p>{message.message}</p> */}
      <h1 className="text-3xl font-bold mb-6">Product Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product:Product) => (
          <div
            key={product.id}
            className=" bg-gray-200 relative rounded-lg overflow-hidden shadow-lg h-64 flex-col"
          >
            {/* Background image */}
            <Image
              src={product.image}
              alt={product.title}
              width={'100'}
                            height={'100'}
              className="object-top"
            />

            {/* Card content */}
            <div className="bg-black/60 text-white p-4 w-full object-bottom">
              <h2 className="font-bold">{product.title}</h2>
              <p className="text-sm line-clamp-2">{product.description}</p>
            </div>
          </div>
        ))}
      </div>
      <LogoutButton></LogoutButton>
    </main>
    </div>
  </>
}