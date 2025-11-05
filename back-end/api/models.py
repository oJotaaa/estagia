from django.db import models
from django.contrib.auth.models import AbstractUser


class Habilidade(models.Model):
    nome = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.nome
    

# Create your models here.
class Usuario(AbstractUser):
    habilidades = models.ManyToManyField(Habilidade, related_name='usuario')

class Vaga(models.Model):
    titulo = models.CharField(max_length=200)
    empresa = models.CharField(max_length=100)
    descricao = models.TextField()
    localidade = models.CharField(max_length=100)
    data_publicacao = models.DateTimeField()
    link = models.URLField()
    usuarios_que_salvaram = models.ManyToManyField(Usuario, related_name='vagas_salvas', blank=True)

    def __str__(self):
        return self.titulo
    
class Curso(models.Model):
    titulo = models.CharField(max_length=200)
    provedor = models.CharField(max_length=100)
    descricao = models.TextField()
    link = models.URLField()
    duracao_horas = models.IntegerField(null=True, blank=True)
    nivel = models.CharField(max_length=50)
    tipo = models.CharField(max_length=50)

    def __str__(self):
        return self.titulo