const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

export const IMG = {
  heroCut: u("1517836357463-d25dfeac3438", 1200),
  ticker: u("1571902943202-507ec2618e8f", 1200),
  problema: u("1526506118085-60ce8714f8c5", 1200),
  pilar1: u("1534438327276-14e5300c3a48", 1200),
  pilar2: u("1541534741688-6078c6bfb5c5", 1200),
  pilar3: u("1574680096145-d05b474e2155", 1200),
  pilar4: u("1518611012118-696072aa579a", 1200),
  prog1: u("1583454110551-21f2fa2afe61", 1000),
  prog2: u("1605296867304-46d5465a13f1", 1000),
  prog3: u("1552674605-db6ffd4facb5", 1000),
  prog4: u("1517963879433-6ad2b056d712", 1000),
  prog5: u("1594381898411-846e7d193883", 1000),
  testimonio: u("1567013127542-490d757e51fc", 1400),
  consecuencias: u("1571019613454-1cb2f99b2d8b", 1400),
  cta: u("1549060279-7e168fcee0c2", 1800),
  coach1: u("1567013127542-490d757e51fc", 600),
  coach2: u("1594381898411-846e7d193883", 600),
  coach3: u("1583454110551-21f2fa2afe61", 600)
};
