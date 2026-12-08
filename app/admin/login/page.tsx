import LoginForm from "./LoginForm";

const NOTICES: Record<string, string> = {
  unknown:
    "Bu Google hesabı için kayıtlı bir kullanıcı yok. Yönetici hesabı önce Supabase'de oluşturulmalıdır.",
  google: "Google ile giriş tamamlanamadı. Lütfen tekrar deneyin.",
  config: "Supabase yapılandırılmamış. .env.local dosyasını kontrol edin.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string | string[] }>;
}) {
  const { error } = await searchParams;
  const key = Array.isArray(error) ? error[0] : error;
  return <LoginForm notice={key ? NOTICES[key] : undefined} />;
}
