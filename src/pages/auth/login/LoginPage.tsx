import { LoginForm } from '@/components/login-form'
import LoginImage from '@/assets/login/login-Image.jpg'

export default function LoginPage() {
    return (
        <div className="grid min-h-svh lg:grid-cols-2">
            <div className="flex flex-col gap-4 p-1 border md:p-10">
                <div className="flex flex-1 items-center justify-center ">
                    <div className="w-full max-w-md min-h-[450px] p-6 bg-greys-200 rounded-lg shadow-lg">
                        <LoginForm />
                    </div>
                </div>
            </div>
            <div className="bg-muted relative hidden lg:block">
                <img
                    src={LoginImage}
                    alt="Image"
                    className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
                />
            </div>
        </div>
    )
}
