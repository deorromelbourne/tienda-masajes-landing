/*
Design: Neo-Brutalismo Sensual - Landing Page Única
- Secciones apiladas verticalmente
- Verificación de edad al inicio
- Catálogo de servicios
- CTA final con enlace
- Totalmente responsivo
*/

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useState } from "react";

export default function Home() {
  const [ageVerified, setAgeVerified] = useState(false);

  const handleAgeYes = () => {
    setAgeVerified(true);
  };

  const handleAgeNo = () => {
    window.location.href = "https://www.google.com";
  };

  const handleContinue = () => {
    window.location.href = "https://aoarlv.trueelure.com/?utm_source=da57dc555e50572d&ban=fb&j1=1&s1=234303&s2=2187961&s3=Tazmania";
  };

  const services = [
    {
      title: "Masaje Relajante",
      description: "Relajación profunda con técnicas suaves que alivian el estrés.",
      duration: "60 min",
      image: "https://private-us-east-1.manuscdn.com/sessionFile/0mUFI2GDJg6OcHDbHte4AI/sandbox/YXxjKy4cv1jC6HapbAJnnA-img-3_1771205269000_na1fn_c3BhLXN0b25lcy1taW5pbWFs.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvMG1VRkkyR0RKZzZPY0hEYkh0ZTRBSS9zYW5kYm94L1lYeGpLeTRjdjFqQzZIYXBiQUpubkEtaW1nLTNfMTc3MTIwNTI2OTAwMF9uYTFmbl9jM0JoTFhOMGIyNWxjeTF0YVc1cGJXRnMucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=YikU~itIR0ji-3cEF7smIq~RWJI1SVm-XFDFLqIFwkzjjo-1~JQ6QPwWCSLQ-72YKbom3egFqHFsVytzJvzKaFqZLiPGfwytjQF4SMltiSDLaPtCd77tgidIv4waFoqYdb0WcgXP4ZZCFaqpFa0JXD4jHFiTxMx4s8sw1FQb2MpgViWtgNHaceWIkS3d6pcpIjHYslppjTY2F4O1Yn83FSOSwVPMyZuO73LI7xWD4-g2ZuOcdgKE8TXpcoivIa7MiNxzFzQchtRkshFENFY3Pwb0T40xuxzytkZucc1dt7d2VWfcd83koo5hB9IcGA8jFJqnmwzIp-IxyvQe976L5A__"
    },
    {
      title: "Masaje Terapéutico",
      description: "Técnicas especializadas para dolores específicos y recuperación muscular.",
      duration: "75 min",
      image: "https://private-us-east-1.manuscdn.com/sessionFile/0mUFI2GDJg6OcHDbHte4AI/sandbox/YXxjKy4cv1jC6HapbAJnnA-img-2_1771205271000_na1fn_bWFzc2FnZS1oYW5kcy1hYnN0cmFjdA.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvMG1VRkkyR0RKZzZPY0hEYkh0ZTRBSS9zYW5kYm94L1lYeGpLeTRjdjFqQzZIYXBiQUpubkEtaW1nLTJfMTc3MTIwNTI3MTAwMF9uYTFmbl9iV0Z6YzJGblpTMW9ZVzVrY3kxaFluTjBjbUZqZEEucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=oDJ~scFrpgsrifhVSEVIBu8fakcM6ND9F-WFkn0clUfmsdLEbEohSXxjM7Ydrm~DRZgW65wjmE47dEqYw6orO6rksik51FsFHRVRQqesrGCrtEPqejVTDnERBfQyxkfmI-NEcpmvVCLEV170CpVDuWo0Oh-djaGJ5GUVWNFsw3YXeyDJ062MNd56UPAZk1FXC5EY-9TPAZW9kh73oPVgu~guJD9jfLDn077sSuo1zBwbsh9GNu~2XqL9lJLFLqtFL8rOy6Ia4sG11UF4Ct2I20foCnBlhBydnjpq~lnl0Wqu3oeNCTE023-arKfdMYICNYntMVUw-Ga9W4tMA66Y~A__"
    },
    {
      title: "Masaje Sensorial",
      description: "Experiencia íntima con aromaterapia y técnicas sensuales.",
      duration: "90 min",
      image: "https://private-us-east-1.manuscdn.com/sessionFile/0mUFI2GDJg6OcHDbHte4AI/sandbox/YXxjKy4cv1jC6HapbAJnnA-img-4_1771205271000_na1fn_bWFzc2FnZS1vaWwtbHV4dXJ5.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvMG1VRkkyR0RKZzZPY0hEYkh0ZTRBSS9zYW5kYm94L1lYeGpLeTRjdjFqQzZIYXBiQUpubkEtaW1nLTRfMTc3MTIwNTI3MTAwMF9uYTFmbl9iV0Z6YzJGblpTMXZhV3d0YkhWNGRYSjUucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=RWRnGY2jfZKvcUouP1XCzPhl-oPoqGcixVIn8iYMJ-C-Uxnx8Hw4bnNvOuWvTqmkCen6w8uBnXUCLQTeq2mQD8Uvo7oFODZpnIHGzGS-m9nxt-6rxe6nLyzJmXS9fcMZllehzpE5Un3Fd5LL-atmvPxBnpCZZu89UKduPTfScSghtEh-hKZf~EXb9AYLYLSTOq2-mebQbtmCy1FZO6CyPTX-josKUg3IZgdkArvSUeQR0jOFt1JvhawYOBw-HA0GVZPMzRbBFu0iorwX~fgBhMb5GQ1j3LnTHbDfIB12m5OrhvT3UTRsVkxrfTVyKsOlZRt8VSMODIOpXlWBOYDfCA__"
    },
    {
      title: "Masaje Premium con Final Feliz",
      description: "Experiencia exclusiva con liberación total del estrés. Discreción garantizada.",
      duration: "120 min",
      featured: true,
      image: "https://private-us-east-1.manuscdn.com/sessionFile/0mUFI2GDJg6OcHDbHte4AI/sandbox/YXxjKy4cv1jC6HapbAJnnA-img-5_1771205268000_na1fn_YWJzdHJhY3Qtc2Vuc3VhbC1jdXJ2ZXM.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvMG1VRkkyR0RKZzZPY0hEYkh0ZTRBSS9zYW5kYm94L1lYeGpLeTRjdjFqQzZIYXBiQUpubkEtaW1nLTVfMTc3MTIwNTI2ODAwMF9uYTFmbl9ZV0p6ZEhKaFkzUXRjMlZ1YzNWaGJDMWpkWEoyWlhNLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=v125QYcL6lj0rjqmjsw9CdiK0Hroszso8JkdFbm2Wj3wAPlUmk6cX-QAOZnSn8~8nu8C-tzga81JCOWvlNJDxtrXppRT9XDAdIrgrIwTcHkdHMBW0sAFVO5TNPi4-sisgwV~zVFQIUfXyplmfpvvozNrIG7K1hzqxcr~pPkZ5wxYnLndRDLwMzhN5PAI48g-GKsC9Og03uPJjL8KrsLDrF68WbcAYXQR9H1yKKAF34-2hsfd9yf1-azkv3KDWEaazJ-xI2q9bU8cWDUSn47t~x1eq1i9utDBOrdaxVOMbJuyBfIzZAwClJkSk3RCfNeB8jeBTNcQnrmN6nUjb60~BQ__"
    }
  ];

  if (!ageVerified) {
    return (
      <div className="min-h-screen flex flex-col lg:flex-row bg-white">
        {/* Left - Content */}
        <div className="flex-1 bg-[#DC143C] text-white flex items-center justify-center p-8 lg:p-16">
          <div className="max-w-2xl w-full space-y-12">
            <div className="space-y-6">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                Masajes Premium
              </h1>
              <div className="h-1 w-32 bg-white"></div>
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-2xl sm:text-3xl font-semibold">
                  ¿Eres mayor de edad?
                </p>
                <p className="text-lg sm:text-xl opacity-90">
                  Nuestros servicios están destinados exclusivamente para adultos mayores de 18 años.
                </p>
              </div>

              <div className="space-y-4">
                <p className="text-2xl sm:text-3xl font-semibold">
                  ¿Deseas continuar?
                </p>
                <p className="text-lg sm:text-xl opacity-90">
                  Al continuar, confirmas que tienes la edad legal.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 pt-8">
              <Button
                onClick={handleAgeYes}
                size="lg"
                className="bg-white text-[#DC143C] hover:bg-[#FFF5F5] border-4 border-white text-2xl font-bold py-8 px-12 transition-all duration-200 hover:scale-105"
              >
                SÍ, SOY MAYOR
              </Button>
              <Button
                onClick={handleAgeNo}
                size="lg"
                variant="outline"
                className="bg-transparent text-white hover:bg-white hover:text-[#DC143C] border-4 border-white text-2xl font-bold py-8 px-12 transition-all duration-200 hover:scale-105"
              >
                NO, SALIR
              </Button>
            </div>
          </div>
        </div>

        {/* Right - Image */}
        <div 
          className="flex-1 bg-cover bg-center min-h-[50vh] lg:min-h-screen"
          style={{
            backgroundImage: `url('https://private-us-east-1.manuscdn.com/sessionFile/0mUFI2GDJg6OcHDbHte4AI/sandbox/YXxjKy4cv1jC6HapbAJnnA-img-1_1771205275000_na1fn_aGVyby1tYXNzYWdlLXNlbnN1YWw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvMG1VRkkyR0RKZzZPY0hEYkh0ZTRBSS9zYW5kYm94L1lYeGpLeTRjdjFqQzZIYXBiQUpubkEtaW1nLTFfMTc3MTIwNTI3NTAwMF9uYTFmbl9hR1Z5YnkxdFlYTnpZV2RsTFhObGJuTjFZV3cucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=qPpjXgj0PGAy79olDl6o3bGBg0hRve857n5kw~coipQFMIOzdCXz9N6kEqpCMtAl2LBw~rIx1nRiaL1jretl2PyPcL36aWB8rgJ7S7q-aKMTCwIqay6ZVH-KAcOpqsRHvnxJA87jqBaUKwK-MYokZIWec5p2LDhCt186yyDwp80Gc7~4G00E4wIGUS9h4QQ3HRDVI~4Jba0FgBbhcUZ8j5jTXspIArmunrPHpeFriZaYWwuM6LlhN3MDtCgGAOuS5MOeq1EQt7sMqn77sT3oBPqmmZfcbhVXA5uZdAkLCkuwA~41ZiIAjyKOgvi-7-NOK6CZEhFvK7usbq8vs3VD2Q__')`
          }}
        >
          <div className="w-full h-full bg-black/20"></div>
        </div>
      </div>
    );
  }

  // Contenido después de verificación de edad
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <div className="container py-16 lg:py-24">
        <div className="max-w-4xl">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
            Nuestros Servicios
          </h1>
          <div className="h-1 w-32 bg-[#FF1493] mb-8"></div>
          <p className="text-xl sm:text-2xl text-gray-300 leading-relaxed">
            Descubre una experiencia única de relajación y placer. Cada servicio está diseñado para brindarte el máximo bienestar en un ambiente privado, seguro y discreto.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="container pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`bg-white text-black border-4 overflow-hidden transition-all duration-200 hover:scale-[1.02] ${
                service.featured ? "border-[#FF1493] md:col-span-2" : "border-black"
              }`}
            >
              <div className={service.featured ? "flex flex-col lg:flex-row" : ""}>
                <div 
                  className={`bg-cover bg-center ${
                    service.featured ? "lg:w-1/2 h-64 lg:h-auto" : "h-64"
                  }`}
                  style={{ backgroundImage: `url('${service.image}')` }}
                ></div>
                <div className={`p-8 ${service.featured ? "lg:w-1/2" : ""}`}>
                  {service.featured && (
                    <div className="inline-block bg-[#FF1493] text-white px-4 py-2 mb-4 font-bold text-sm">
                      PREMIUM
                    </div>
                  )}
                  <h3 className="text-3xl sm:text-4xl font-bold mb-4">
                    {service.title}
                  </h3>
                  <div className="h-1 w-16 bg-[#DC143C] mb-6"></div>
                  <p className="text-lg mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="flex items-center gap-2 text-[#DC143C] font-semibold text-lg">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {service.duration}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-[#DC143C] text-white py-16 lg:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold">
              ¿Listo para tu experiencia?
            </h2>
            <p className="text-xl sm:text-2xl opacity-90">
              Visita nuestra página oficial para reservar tu cita.
            </p>
            <Button
              onClick={handleContinue}
              size="lg"
              className="bg-white text-[#DC143C] hover:bg-[#FFF5F5] border-4 border-white text-2xl font-bold py-8 px-16 transition-all duration-200 hover:scale-105"
            >
              RESERVAR AHORA
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-black border-t-4 border-white py-8">
        <div className="container text-center text-gray-400">
          <p className="text-sm">
            © 2026 Masajes Premium. Servicios para mayores de 18 años.
          </p>
        </div>
      </div>
    </div>
  );
}
