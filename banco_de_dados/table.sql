-- Scripts de criação de tabelas para um sistema de biblioteca

create table livro(
	id serial primary key,
	titulo VARCHAR(200) not null,
	auto VARCHAR(200) not null,
	isbn VARCHAR(30) unique not null,
	ano_publicacao int not null
)

CREATE TABLE editora (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(200) NOT NULL,
    cidade VARCHAR(100),
    pais VARCHAR(100)
);

ALTER TABLE livro
ADD COLUMN editora_id INT;

ALTER TABLE livro
ADD CONSTRAINT fk_livro_editora
FOREIGN KEY (editora_id) REFERENCES editora(id);

ALTER TABLE livro
RENAME COLUMN auto TO autor;


