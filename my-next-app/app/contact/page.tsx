import Image from "next/image";

export default function Contact (){
      console.log('about page is in server  side rendering');

    return<>
    
    <main>
        <div>contact page </div>
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
        <Image src={"https://sp.yimg.com/ib/th/id/OIP.a9vxjhkZ6CAA0CqSOYxG2gHaE8?pid=Api&w=148&h=148&c=7&dpr=2&rs=1"} alt={"Contact page image"}
        width={180}
        height={70}
        priority></Image>
        </div>
    </main>
    </>
}