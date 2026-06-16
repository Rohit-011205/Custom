import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import useAuth from '../../hooks/useAuth.js'

const RegisterPage = () => {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [step, setStep] = useState(1) // Step 1: basics, Step 2: role details
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'visitor',
    companyName: '',
    companyDescription: '',
    phone: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleNext = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.password) return
    setStep(2)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      }
      if (formData.role === 'exhibitor') {
        payload.companyName = formData.companyName
        payload.companyDescription = formData.companyDescription
        payload.phone = formData.phone
      }

      const user = await register(payload)

      if (user.role === 'admin') navigate('/admin')
      else if (user.role === 'exhibitor') navigate('/exhibitor')
      else navigate('/visitor')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputClass = "w-full px-0 py-3 bg-transparent border-0 border-b text-sm outline-none transition-colors"
  const inputStyle = { borderColor: '#c8b99a', color: '#2c2416' }
  const labelClass = "block text-xs tracking-widest uppercase mb-2"
  const labelStyle = { color: '#9c8e78' }

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#f5f0e8' }}>

      {/* Left Panel */}
      <div
        className="hidden lg:flex lg:w-1/2 flex-col justify-between p-16 relative overflow-hidden"
        style={{ backgroundColor: '#ede8de' }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 50%, #c8b99a 1px, transparent 1px),
                              radial-gradient(circle at 70% 20%, #c8b99a 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />

        <div>
          <span className="font-serif text-2xl tracking-wide" style={{ color: '#2c2416' }}>
            Expo<em>Elite</em>
          </span>
        </div>

        <div className="relative z-10">
          <p className="font-serif text-5xl leading-tight mb-6" style={{ color: '#2c2416' }}>
            Join the most{' '}
            <em style={{ color: '#7a8c5c' }}>curated</em>
            <br />
            exhibition
            <br />
            community.
          </p>
          <p className="text-sm tracking-widest uppercase" style={{ color: '#9c8e78', fontFamily: 'Jost' }}>
            — Spring / Summer 2026
          </p>
        </div>

        <div className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>
          London · Milan · Kyoto
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex flex-col justify-center items-center px-8 py-16">

        <div className="lg:hidden mb-10">
          <span className="font-serif text-2xl tracking-wide" style={{ color: '#2c2416' }}>
            Expo<em>Elite</em>
          </span>
        </div>

        <div className="w-full max-w-md">

          {/* Step indicator */}
          <div className="flex items-center gap-3 mb-10">
            <div
              className="h-px flex-1 transition-all duration-500"
              style={{ backgroundColor: step >= 1 ? '#2c2416' : '#c8b99a' }}
            />
            <span className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>
              Step {step} of 2
            </span>
            <div
              className="h-px flex-1 transition-all duration-500"
              style={{ backgroundColor: step >= 2 ? '#2c2416' : '#c8b99a' }}
            />
          </div>

          {/* Heading */}
          <div className="mb-10">
            <p className="text-xs tracking-widest uppercase mb-3" style={{ color: '#9c8e78' }}>
              {step === 1 ? 'Create your account' : 'Your role at ExpoElite'}
            </p>
            <h1 className="font-serif text-4xl font-light" style={{ color: '#2c2416' }}>
              {step === 1 ? 'Tell us about yourself' : 'How will you participate?'}
            </h1>
          </div>

          {/* Error */}
          {error && (
            <div
              className="mb-6 px-4 py-3 text-sm border"
              style={{ backgroundColor: '#fdf3f0', borderColor: '#d4846a', color: '#9c4a30' }}
            >
              {error}
            </div>
          )}

          {/* Step 1 */}
          {step === 1 && (
            <form onSubmit={handleNext} className="space-y-6">
              <div>
                <label className={labelClass} style={labelStyle}>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                  className={inputClass}
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = '#7a8c5c')}
                  onBlur={(e) => (e.target.style.borderColor = '#c8b99a')}
                />
              </div>

              <div>
                <label className={labelClass} style={labelStyle}>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  className={inputClass}
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = '#7a8c5c')}
                  onBlur={(e) => (e.target.style.borderColor = '#c8b99a')}
                />
              </div>

              <div>
                <label className={labelClass} style={labelStyle}>Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    placeholder="Min. 6 characters"
                    className={`${inputClass} pr-12`}
                    style={inputStyle}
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

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-4 text-xs tracking-widest uppercase font-medium transition-all duration-300"
                  style={{ backgroundColor: '#2c2416', color: '#f5f0e8' }}
                  onMouseEnter={(e) => (e.target.style.backgroundColor = '#7a8c5c')}
                  onMouseLeave={(e) => (e.target.style.backgroundColor = '#2c2416')}
                >
                  Continue →
                </button>
              </div>
            </form>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Role selector */}
              <div>
                <label className={labelClass} style={labelStyle}>I am joining as</label>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  {['visitor', 'exhibitor'].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setFormData((p) => ({ ...p, role: r }))}
                      className="py-4 text-xs tracking-widest uppercase border transition-all duration-200"
                      style={{
                        backgroundColor: formData.role === r ? '#2c2416' : 'transparent',
                        color: formData.role === r ? '#f5f0e8' : '#9c8e78',
                        borderColor: formData.role === r ? '#2c2416' : '#c8b99a',
                      }}
                    >
                      {r === 'visitor' ? '👤 Visitor' : '🏪 Exhibitor'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Exhibitor fields */}
              {formData.role === 'exhibitor' && (
                <div className="space-y-6">
                  <div>
                    <label className={labelClass} style={labelStyle}>Company Name *</label>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      required
                      placeholder="Your brand or company"
                      className={inputClass}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = '#7a8c5c')}
                      onBlur={(e) => (e.target.style.borderColor = '#c8b99a')}
                    />
                  </div>
                  <div>
                    <label className={labelClass} style={labelStyle}>Company Description</label>
                    <textarea
                      name="companyDescription"
                      value={formData.companyDescription}
                      onChange={handleChange}
                      rows={3}
                      placeholder="What does your brand do?"
                      className={`${inputClass} resize-none`}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = '#7a8c5c')}
                      onBlur={(e) => (e.target.style.borderColor = '#c8b99a')}
                    />
                  </div>
                  <div>
                    <label className={labelClass} style={labelStyle}>Phone</label>
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 00000 00000"
                      className={inputClass}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = '#7a8c5c')}
                      onBlur={(e) => (e.target.style.borderColor = '#c8b99a')}
                    />
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 py-4 text-xs tracking-widest uppercase border transition-all duration-200"
                  style={{ borderColor: '#c8b99a', color: '#9c8e78' }}
                  onMouseEnter={(e) => (e.target.style.borderColor = '#2c2416')}
                  onMouseLeave={(e) => (e.target.style.borderColor = '#c8b99a')}
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-4 text-xs tracking-widest uppercase font-medium transition-all duration-300 disabled:opacity-50"
                  style={{ backgroundColor: '#2c2416', color: '#f5f0e8' }}
                  onMouseEnter={(e) => !loading && (e.target.style.backgroundColor = '#7a8c5c')}
                  onMouseLeave={(e) => (e.target.style.backgroundColor = '#2c2416')}
                >
                  {loading ? 'Creating...' : 'Join ExpoElite →'}
                </button>
              </div>
            </form>
          )}

          {/* Login link */}
          <p className="text-center text-sm mt-8" style={{ color: '#9c8e78' }}>
            Already have an account?{' '}
            <Link
              to="/login"
              className="underline underline-offset-4"
              style={{ color: '#2c2416' }}
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage