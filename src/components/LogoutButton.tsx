"use client";

import { Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

function LogoutButton() {
  const { toast } = useToast();
  const router = useRouter();
  const [loading, setLoading] = useState(false); // start idle

  const handleLogOut = async () => {
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    const errorMessage = null;

    if (errorMessage) {
      toast({
        title: "Logged Out",
        description: "You have been successfully logged out...",
        variant: "success",
      });
      toast({});
      console.log("success!");
      router.push("/");
    } else {
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
      console.log("Failure!");
    }

    setLoading(false);
  };

  return (
    <Button
      type="button"
      variant="outline"
      onClick={handleLogOut}
      disabled={loading}
      className="flex w-24 items-center justify-center"
    >
      {loading ? <Loader2 className="animate-spin" /> : "Log Out"}
    </Button>
  );
}
export default LogoutButton;
