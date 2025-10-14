import React from "react";
import AuthForm from "@/components/AuthForm";
import { CardHeader, Card, CardTitle } from "@/components/ui/card";

function signUpPage() {
  return (
    <div className="mt-20 flex flex-1 flex-col items-center">
      <Card className="w-full max-w-md">
        <CardHeader className="mb-4">
          <CardTitle className="text 3xl text-center">SignUp</CardTitle>
        </CardHeader>
        <AuthForm type="signUp"></AuthForm>
      </Card>
    </div>
  );
}

export default signUpPage;
