import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'

const LoginPage = () => {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const user = await login(formData.email, formData.password)
      if (user.role === 'admin') navigate('/admin')
      else if (user.role === 'exhibitor') navigate('/exhibitor')
      else navigate('/visitor')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#f5f0e8' }}>

      {/* Left Panel — Decorative */}
      <div
        className="hidden lg:flex lg:w-1/2 flex-col justify-between p-16 relative overflow-hidden"
        style={{ backgroundColor: '#ede8de' }}
      >
        {/* Subtle circle texture */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 50%, #c8b99a 1px, transparent 1px),
                              radial-gradient(circle at 70% 20%, #c8b99a 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Logo */}
        <div>
          <span
            className="font-serif text-2xl tracking-wide"
            style={{ color: '#2c2416' }}
          >
            Expo<em>Elite</em>
          </span>
        </div>

        {/* Center quote */}
        <div className="relative z-10">
          <p
            className="font-serif text-5xl leading-tight mb-6"
            style={{ color: '#2c2416' }}
          >
            Where considered
            <br />
            brands meet a{' '}
            <em style={{ color: '#7a8c5c' }}>discerning</em>
            <br />
            audience.
          </p>
          <p
            className="text-sm tracking-widest uppercase"
            style={{ color: '#9c8e78', fontFamily: 'Jost' }}
          >
            — A Curated Exhibition House, Est. 2024
          </p>
        </div>

        {/* Bottom cities */}
        <div
          className="text-xs tracking-widest uppercase"
          style={{ color: '#9c8e78' }}
        >
          London · Milan · Kyoto
        </div>
      </div>

      {/* Right Panel — Form */}
      <div className="flex-1 flex flex-col justify-center items-center px-8 py-16">

        {/* Mobile logo */}
        <div className="lg:hidden mb-10">
          <span
            className="font-serif text-2xl tracking-wide"
            style={{ color: '#2c2416' }}
          >
            Expo<em>Elite</em>
          </span>
        </div>

        <div className="w-full max-w-md">

          {/* Heading */}
          <div className="mb-10">
            <p
              className="text-xs tracking-widest uppercase mb-3"
              style={{ color: '#9c8e78' }}
            >
              Welcome back
            </p>
            <h1
              className="font-serif text-4xl font-light"
              style={{ color: '#2c2416' }}
            >
              Sign in to your account
            </h1>
          </div>

          {/* Error */}
          {error && (
            <div
              className="mb-6 px-4 py-3 text-sm border"
              style={{
                backgroundColor: '#fdf3f0',
                borderColor: '#d4846a',
                color: '#9c4a30',
              }}
            >
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label
                className="block text-xs tracking-widest uppercase mb-2"
                style={{ color: '#9c8e78' }}
              >
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                className="w-full px-0 py-3 bg-transparent border-0 border-b text-sm outline-none transition-colors"
                style={{
                  borderColor: '#c8b99a',
                  color: '#2c2416',
                }}
                onFocus={(e) => (e.target.style.borderColor = '#7a8c5c')}
                onBlur={(e) => (e.target.style.borderColor = '#c8b99a')}
              />
            </div>

            <div>
              <label
                className="block text-xs tracking-widest uppercase mb-2"
                style={{ color: '#9c8e78' }}
              >
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="••••••••"
                  className="w-full px-0 py-3 bg-transparent border-0 border-b text-sm outline-none pr-12 transition-colors"
                  style={{
                    borderColor: '#c8b99a',
                    color: '#2c2416',
                  }}
                  onFocus={(e) => (e.target.style.borderColor = '#7a8c5c')}
                  onBlur={(e) => (e.target.style.borderColor = '#c8b99a')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="absolute right-0 top-3 text-xs tracking-widest uppercase"
                  style={{ color: '#9c8e78' }}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {/* Submit */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 text-xs tracking-widest uppercase font-medium transition-all duration-300 disabled:opacity-50"
                style={{
                  backgroundColor: '#2c2416',
                  color: '#f5f0e8',
                }}
                onMouseEnter={(e) => (e.target.style.backgroundColor = '#7a8c5c')}
                onMouseLeave={(e) => (e.target.style.backgroundColor = '#2c2416')}
              >
                {loading ? 'Signing in...' : 'Sign In →'}
              </button>
            </div>
          </form>

          {/* Divider */}
          <div className="flex items-center my-8">
            <div className="flex-1 h-px" style={{ backgroundColor: '#c8b99a' }} />
            <span className="px-4 text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>
              or
            </span>
            <div className="flex-1 h-px" style={{ backgroundColor: '#c8b99a' }} />
          </div>

          {/* Register link */}
          <p className="text-center text-sm" style={{ color: '#9c8e78' }}>
            New to ExpoElite?{' '}
            <Link
              to="/register"
              className="underline underline-offset-4 transition-colors"
              style={{ color: '#2c2416' }}
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage