
const ErrorMessage = ({children} : { children: React.ReactNode }) => {
  return (
    <p className="bg-red-50 text-red-600 p-3 uppercase text-sm font-bold border-l-6 border-red-600">{children}</p>
  )
}

export default ErrorMessage;