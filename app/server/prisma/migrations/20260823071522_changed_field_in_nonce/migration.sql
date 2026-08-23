-- AlterTable
CREATE SEQUENCE nonce_id_seq;
ALTER TABLE "Nonce" ALTER COLUMN "id" SET DEFAULT nextval('nonce_id_seq');
ALTER SEQUENCE nonce_id_seq OWNED BY "Nonce"."id";
