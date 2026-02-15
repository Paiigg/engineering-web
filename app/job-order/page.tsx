import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { submitJobOrder } from "@/lib/action";
import { auth, signIn } from "@/auth";
import { SubmitButtons } from "@/components/submit-button";
import { ImageDropzone } from "@/components/image-dropzone";
import { JobOrderForm } from "@/components/job-order-form";

export default async function JobOrderPage() {
  const session = await auth();
  return (
    <section className="min-h-screen  max-w-7xl mx-auto p-4 flex items-center justify-evenly  lg:flex-row flex-col gap-8 mt-12 lg:mt-0">
      <div className="mt-8">
        <h1 className="lg:text-6xl text-2xl font-bold  text-center lg:text-left leading-tight">
          Engineering <br /> Job Order
        </h1>
      </div>
      <Card className="w-full max-w-xl relative">
        {!session?.user ? (
          <div className="absolute w-full h-full top-0 backdrop-blur-sm z-10 flex items-center justify-center ">
            <form
              action={async () => {
                "use server";
                await signIn("google");
              }}
            >
              <button
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Login with Google
              </button>
            </form>
          </div>
        ) : null}
        <CardHeader>
          <CardTitle>Submit Job Order</CardTitle>
          <CardDescription>Masukkan detail Job Order</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="w-full">
            <JobOrderForm />
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
