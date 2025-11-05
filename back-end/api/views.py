from django.shortcuts import render

from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.filters import SearchFilter
from .models import Curso, Vaga, Usuario
from .serializers import CursoSerializer, VagaSerializer, UsuarioSerializer


# Create your views here.
class CursoListAPIView(generics.ListAPIView):
    # Busca todos os cursos
    queryset = Curso.objects.all()
    serializer_class = CursoSerializer


class VagaListAPIView(generics.ListAPIView):
    # Busca todas as vagas
    queryset = Vaga.objects.all()
    serializer_class = VagaSerializer

    filter_backends = [SearchFilter]
    search_fields = ['titulo', 'descricao']


class CadastroUsuarioAPIView(generics.CreateAPIView):
    # Busca todos os usuarios
    queryset = Usuario.objects.all()
    serializer_class = UsuarioSerializer


class SalvarVagaAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, id):
        # Busca a vaga pelo id
        vaga = Vaga.objects.get(id=id);

        # Adiciona o usuário logado à lista
        vaga.usuarios_que_salvaram.add(request.user)

        return Response({"detalhe": "Vaga salva com sucesso"}, status=status.HTTP_200_OK)


class VagasSalvasAPIView(generics.ListAPIView):
    serializer_class = VagaSerializer

    # Verifica a autenticação do usuário
    permission_classes = [IsAuthenticated]

    def get_queryset(self, ):
        return Vaga.objects.filter(usuarios_que_salvaram=self.request.user)
    

class RemoverVagaAPIView(APIView):
    serializer_class = VagaSerializer

    permission_classes = [IsAuthenticated]

    def delete(self, request, id):
        # Busca a vaga de acordo com o id
        vaga = Vaga.objects.get(id=id)

        # Remove o usuario da lista de salvos
        vaga.usuarios_que_salvaram.remove(request.user)

        return Response({"detalhe": "Vaga removida com sucesso"}, status=status.HTTP_200_OK)
