-- Insert initial store info
INSERT INTO store_info (store_name, store_address, store_phone, store_email, description)
VALUES (
  'Minha Loja Online',
  'Rua Exemplo 123, São Paulo - SP',
  '(11) 99999-9999',
  'contato@minhaloja.com',
  'Loja online de roupas, perfumes e acessórios'
)
ON CONFLICT DO NOTHING;

-- Insert initial categories
INSERT INTO categories (name, slug, description)
VALUES 
  ('Roupas Femininas', 'feminino', 'Coleção de roupas para mulheres'),
  ('Roupas Masculinas', 'masculino', 'Coleção de roupas para homens'),
  ('Infantil', 'infantil', 'Roupas e acessórios para crianças'),
  ('Perfumes', 'perfumes', 'Fragrâncias variadas'),
  ('Acessórios', 'acessorios', 'Acessórios em geral')
ON CONFLICT DO NOTHING;
