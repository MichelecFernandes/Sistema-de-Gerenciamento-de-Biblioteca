-- Inserindo editoras
INSERT INTO editora (nome, cidade, pais)
VALUES
    ('Editora do Bairro do Limoeiro', 'Sao Paulo', 'Brasil'),
    ('Quadrinhos da Turma', 'Campinas', 'Brasil'),
    ('Editora Cascao', 'Santos', 'Brasil');
	

-- Inserindo livros
INSERT INTO livro (titulo, autor, isbn, ano_publicacao, editora_id)
VALUES
    ('As Aventuras da Monica', 'Mauricio de Sousa', '9780000000011', 2015, 1),
    ('Cebolinha e Seus Planos Infaliveis', 'Mauricio de Sousa', '9780000000012', 2016, 1),
    ('Magali e o Reino dos Lanches', 'Mauricio de Sousa', '9780000000013', 2018, 2),
    ('Cascao Contra o Banho Misterioso', 'Mauricio de Sousa', '9780000000014', 2019, 3),
    ('Chico Bento na Roca', 'Mauricio de Sousa', '9780000000015', 2014, 2),
    ('Franjinha e o Laboratorio Secreto', 'Mauricio de Sousa', '9780000000016', 2020, 1);

