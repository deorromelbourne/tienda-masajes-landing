/*
Design: Neo-Brutalismo Sensual
- Full-screen section with bold crimson background
- Large Playfair Display title
- Two prominent buttons with thick borders
- Asymmetric layout with image on one side
*/

import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function StepOne() {
  const [, setLocation] = useLocation();

  const handleYes = () => {
    setLocation("/paso-2");
  };

  const handleNo = () => {
    window.location.href = "https://www.google.com";
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left side - Content */}
      <div className="flex-1 bg-[#DC143C] text-white flex items-center justify-center p-8 lg:p-16">
        <div className="max-w-2xl w-full space-y-12">
          <div className="space-y-6">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
              Bienvenido a Masajes Premium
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
                Al continuar, confirmas que tienes la edad legal y aceptas explorar nuestros servicios premium.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 pt-8">
            <Button
              onClick={handleYes}
              size="lg"
              className="bg-white text-[#DC143C] hover:bg-[#FFF5F5] border-4 border-white text-2xl font-bold py-8 px-12 transition-all duration-200 hover:scale-105"
            >
              SÍ, SOY MAYOR DE EDAD
            </Button>
            <Button
              onClick={handleNo}
              size="lg"
              variant="outline"
              className="bg-transparent text-white hover:bg-white hover:text-[#DC143C] border-4 border-white text-2xl font-bold py-8 px-12 transition-all duration-200 hover:scale-105"
            >
              NO, SALIR
            </Button>
          </div>
        </div>
      </div>

      {/* Right side - Image */}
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
