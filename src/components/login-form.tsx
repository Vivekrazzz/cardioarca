import React, { useState } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import axios from '@/plugins/axios'

export function LoginForm({ className, ...props }: React.ComponentPropsWithoutRef<'form'>) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        try {
            const response = await axios.post('https://api.escuelajs.co/api/v1/auth/login', {
                email,
                password
            })

            // Axios puts the response in `response.data`
            const data = response.data

            // Store access and refresh tokens in localStorage
            localStorage.setItem('access_token', data.access_token)
            localStorage.setItem('refresh_token', data.refresh_token)

            alert('Login successful! Token: ' + data.access_token)

            // Optionally redirect the user after login
            // navigate("/dashboard");
        } catch (err: any) {
            // setError(err.response?.data?.message || err.message || "Login failed");
        } finally {
            setLoading(false)
        }
    }

    return (
        <form
            className={cn('flex flex-col gap-6', className)}
            {...props}
            onSubmit={handleSubmit}>
            <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold">Login to your account</h1>
                <p className="text-balance text-sm text-muted-foreground">Enter your email below to login to your account</p>
            </div>
            <div className="grid gap-6">
                <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="m@example.com"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={loading}
                    />
                </div>
                <div className="grid gap-2">
                    <div className="flex items-center">
                        <Label htmlFor="password">Password</Label>
                        <a
                            href="#"
                            className="ml-auto text-sm underline-offset-4 hover:underline">
                            Forgot your password?
                        </a>
                    </div>
                    <Input
                        id="password"
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={loading}
                    />
                </div>
                {error && <div className="text-red-500 text-sm text-center">{error}</div>}
                <Button
                    type="submit"
                    variant="primary"
                    className="w-full"
                    disabled={loading}
                    size="medium">
                    {loading ? 'Logging in...' : 'Login'}
                </Button>
            </div>
            <div className="text-center text-sm">
                Don&apos;t have an account?{' '}
                <a
                    href="#"
                    className="underline underline-offset-4">
                    Sign up
                </a>
            </div>
        </form>
    )
}
