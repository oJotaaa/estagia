# api/serializers.py
from rest_framework import serializers
from .models import Usuario, Habilidade, Vaga, Curso


class HabilidadeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Habilidade
        fields = ['id', 'name']


class CursoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Curso
        fields = '__all__'


class VagaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Vaga
        fields = '__all__'


class UsuarioSerializer(serializers.ModelSerializer):
    habilidades = serializers.ListField(
        child=serializers.CharField(), write_only=True, required=False
    )

    nome_completo = serializers.CharField(write_only=True)

    class Meta:
        model = Usuario
        fields = ["nome_completo", "email", "password", "habilidades"]
        extra_kwargs = {
            'password': {'write_only': True}
        }

    def create(self, validated_data):
        # Separar os dados relacionados
        habilidades_data = validated_data.pop('habilidades', [])
        nome_completo = validated_data.pop('nome_completo')

        if 'email' not in validated_data:
            raise serializers.ValidationError({'email': 'Este campo é obrigatório.'})

        email = validated_data['email']
        username = email

        partes_nome = nome_completo.split(' ', 1)
        first_name = partes_nome[0]
        last_name = partes_nome[1] if len(partes_nome) > 1 else ''

        # Criar o usuário e criptografar a senha
        usuario = Usuario.objects.create_user(
            username=username,
            email=email,
            password=validated_data['password'],
            first_name=first_name,
            last_name=last_name
        )

        # Criar/ligar habilidades
        for nome_habilidade in habilidades_data:
            habilidade_obj, created = Habilidade.objects.get_or_create(nome=nome_habilidade)
            usuario.habilidades.add(habilidade_obj)

        return usuario