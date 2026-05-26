import { ArrowRightIcon, ArrowUpRightIcon, EyeIcon, LockIcon } from '../components/Icons'
import { TypewriterText } from '../components/TypewriterText'

const subtitleText = 'Sign in to access your account and manage your gaming platform.'

const unlockFrames = [
  '/anim/anim 1.png',
  '/anim/anim 2.png',
  '/anim/anim3.png',
  '/anim/anim4.png',
]

export function LoginPage({ error, isUnlocking = false, onPasswordChange, onSubmit, password }) {
  return (
    <main className={isUnlocking ? 'login-page is-unlocking text-[#090b18]' : 'login-page text-[#090b18]'}>
      <section className="login-frame relative">
        <div className="login-visual pointer-events-none absolute inset-0 hidden overflow-hidden lg:block">
          <div className="login-blue-panel absolute inset-0" />
          <img className="login-pattern absolute max-w-none object-fill" src="/pattern/line connection.png" alt="" />
          {isUnlocking ? (
            <div className="unlock-sequence" aria-hidden="true">
              {unlockFrames.map((src, index) => (
                <img className={`unlock-frame-img unlock-frame-img-${index + 1}`} src={src} alt="" key={src} />
              ))}
            </div>
          ) : (
            <img className="login-illustration absolute max-w-none object-fill" src="/illus/illus.png" alt="API gaming platform illustration" />
          )}
        </div>
        {isUnlocking ? <div className="unlock-deep-zoom" aria-hidden="true" /> : null}
        {isUnlocking ? <div className="unlock-flash" aria-hidden="true" /> : null}

        <header className="login-header relative z-10">
          <a className="inline-flex items-center" href="#" aria-label="API home">
            <img className="login-logo h-12 w-auto sm:h-14 lg:h-auto" src="/logo.png" alt="API" />
          </a>
        </header>

        <div className="login-content relative z-10 flex items-center lg:block">
          <form className="login-form mx-auto w-full max-w-[662px]" onSubmit={onSubmit}>
            <div className="login-copy max-w-[454px]">
              <h1 className="login-title max-w-[454px] text-[52px] font-extrabold leading-[95%] tracking-[-0.03em] text-[#080a16] sm:text-[82px]">
                Welcome
                <br />
                Back<span className="text-[#072fff]">.</span>
              </h1>
              <p className="login-subtitle mt-6 max-w-[454px] text-base font-normal leading-[130%] tracking-[-0.03em] text-[#727684] sm:text-[24px]">
                <TypewriterText text={subtitleText} />
              </p>
            </div>

            <div className="login-field">
              <label className="login-label text-base font-bold leading-7 text-[#1f2230]" htmlFor="password">
                Password
              </label>
              <div className="login-input mt-3 flex h-[72px] items-center gap-[30px] border border-[#cfd4df] bg-white px-5 text-[#a4aaba] shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:h-[92px] sm:px-8">
                <LockIcon />
                <input
                  className="login-password-input min-w-0 flex-1 border-0 bg-transparent font-normal text-[#121522] outline-none placeholder:text-[#a4aaba]"
                  id="password"
                  name="password"
                  onChange={onPasswordChange}
                  placeholder="Enter your password"
                  type="password"
                  value={password}
                  disabled={isUnlocking}
                />
                <button
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-[#9ca3b3] transition hover:bg-[#f3f5f9] hover:text-[#5d6472]"
                  type="button"
                  aria-label="Show password"
                  disabled={isUnlocking}
                >
                  <EyeIcon />
                </button>
              </div>
              {error ? <p className="login-error">{error}</p> : null}
            </div>

            <div className="login-action">
              <button
                className="login-button group relative flex h-[72px] w-full items-center justify-between overflow-hidden bg-[linear-gradient(100deg,#075cff_0%,#0919ed_100%)] px-5 font-semibold text-white shadow-[0_18px_45px_rgba(7,63,255,0.22)] transition hover:brightness-110 sm:h-[92px] sm:px-8"
                type="submit"
                disabled={isUnlocking}
              >
                <ArrowRightIcon className="h-6 w-6 opacity-0" />
                <span>Login</span>
                <ArrowRightIcon className="h-6 w-6 transition group-hover:translate-x-1" />
              </button>

              <div className="login-help mt-6 flex items-center justify-center gap-3 text-sm leading-6 sm:text-base">
                <span className="text-[#636876]">Need help?</span>
                <a className="inline-flex items-center gap-1.5 font-bold text-[#0438ff]" href="#">
                  Contact us
                  <ArrowUpRightIcon />
                </a>
              </div>
            </div>
          </form>
        </div>
      </section>
    </main>
  )
}
