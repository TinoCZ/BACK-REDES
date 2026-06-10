import express, { json } from 'express';
import cors from 'cors';
import { MercadoPagoConfig, Preference } from "mercadopago";
import dotenv from 'dotenv';
dotenv.config();


const client = new MercadoPagoConfig({
  accessToken: process.env.ACCESS_TOKEN_MP,
  
});



const app = express();
const port = process.env.PORT || 3001;

const cuadernilloUrls = {
    "Manejo de la ansiedad": "https://6637f09f2788c428fa1f40e7--gleaming-selkie-69958e.netlify.app/",
    "Autoestima": "https://6637f0ba2e909522a49f9699--leafy-baklava-fca14b.netlify.app/",
    "Manejo del panico": "https://6637f0cf822f9426d81cb1b3--superb-bonbon-c88320.netlify.app/",
    "Valores": "https://redes-mentales-cuadernillo-valores.netlify.app/",
};




app.use(cors());
app.use(express.json());

app.get("/", (req, res)=> {
    res.send("Soy el server")
})

app.post("/create_preference", async (req, res) => {
  try {
    const { title, price, quantity } = req.body;

    // 👇 PONÉLOS ACÁ
    console.log("TITLE:", title);
    console.log("URL:", cuadernilloUrls[title]);

    const body = {
      items: [
        {
           title: title,
      quantity: quantity,
      unit_price: Number(price),
      currency_id: "ARS",
        },
      ],
      back_urls: {
        success: cuadernilloUrls[title],
        failure: cuadernilloUrls[title],
        pending: cuadernilloUrls[title],
      },
      auto_return: "approved",
    };

    const preference = new Preference(client);
    const result = await preference.create({ body });

    res.json({
      id: result.id,
    });

  } catch (error) {
  console.log("ERROR COMPLETO:");
  console.dir(error, { depth: null });
}

  
});


app.listen(port, ()=> {
    console.log(`El servidor esta corriendo por ${port}`)
})



export default app;
