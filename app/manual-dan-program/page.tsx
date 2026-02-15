import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  kpkManual,
  lineempatPlc,
  linesatuPlc,
  tftcManual,
} from "@/lib/constant";
import Link from "next/link";

export default function LaporanShiftPage() {
  return (
    <section className="min-h-screen  max-w-7xl mx-auto px-4 py-20  flex flex-col gap-8 ">
      <div>
        <h1 className="text-6xl font-bold ">Manual dan Program</h1>
      </div>
      <div className="grid lg:grid-cols-4 grid-cols-1 gap-4  w-full">
        <Accordion type="single" collapsible>
          <AccordionItem value="manual">
            <AccordionTrigger>Manual Book</AccordionTrigger>
            <AccordionContent className="text-muted-foreground pl-2">
              <Accordion type="single" collapsible>
                <AccordionItem value="line4">
                  <AccordionTrigger>TFTC (Line 4)</AccordionTrigger>
                  {tftcManual.map((manual) => (
                    <AccordionContent key={manual.id} className="pl-2">
                      <Link
                        href={manual.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {manual.title}
                      </Link>
                    </AccordionContent>
                  ))}
                </AccordionItem>
                <AccordionItem value="kpk">
                  <AccordionTrigger>Kopikap</AccordionTrigger>
                  {kpkManual.map((manual) => (
                    <AccordionContent key={manual.id} className="pl-2">
                      <Link
                        href={manual.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {manual.title}
                      </Link>
                    </AccordionContent>
                  ))}
                </AccordionItem>
              </Accordion>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <Accordion type="single" collapsible>
          <AccordionItem value="plc">
            <AccordionTrigger>Program PLC</AccordionTrigger>
            <AccordionContent className="text-muted-foreground pl-2">
              <Accordion type="single" collapsible>
                <AccordionItem value="l1">
                  <AccordionTrigger>LINE 1 (New Amstar)</AccordionTrigger>
                  {linesatuPlc.map((manual) => (
                    <AccordionContent key={manual.id} className="pl-2">
                      <Link
                        href={manual.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {manual.title}
                      </Link>
                    </AccordionContent>
                  ))}
                </AccordionItem>
                <AccordionItem value="l4">
                  <AccordionTrigger>
                    LINE 4 (Taiwan Filler Tech)
                  </AccordionTrigger>
                  {lineempatPlc.map((manual) => (
                    <AccordionContent key={manual.id} className="pl-2">
                      <Link
                        href={manual.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {manual.title}
                      </Link>
                    </AccordionContent>
                  ))}
                </AccordionItem>
              </Accordion>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <Accordion type="single" collapsible>
          <AccordionItem value="hmi">
            <AccordionTrigger>Program HMI</AccordionTrigger>
            <AccordionContent>Coming Soon...</AccordionContent>
          </AccordionItem>
        </Accordion>
        <Accordion type="single" collapsible>
          <AccordionItem value="driver">
            <AccordionTrigger>Program Driver</AccordionTrigger>
            <AccordionContent>Coming Soon...</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
}
