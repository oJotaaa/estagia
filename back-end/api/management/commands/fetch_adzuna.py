# api/management/commands/fetch_vagas.py
from django.core.management.base import BaseCommand
from api.models import Vaga
import requests
import os
from dotenv import load_dotenv

class Command(BaseCommand):
    # Uma pequena ajuda/descrição para o comando
    help = 'Busca vagas de APIs externas e salva no banco de dados'

    def add_arguments(self, parser):
        parser.add_argument(
            '--search',
            dest='search_term',
            help='O termo de pesquisa (ex: Python) para buscar na API',
        )

    # A função principal que será executada
    def handle(self, *args, **options):
        # Carregar as variáveis do .env
        load_dotenv()

        # Ler as variáveis do ambiente
        APP_ID = os.getenv('APP_ID')
        APP_KEY = os.getenv('APP_KEY')

        # Avisar que o comando começou
        self.stdout.write(self.style.SUCCESS('Iniciando a busca por vagas... (Adzuna)'))

        if APP_ID and APP_KEY:
            self.stdout.write(f"APP_ID carregado com sucesso: {APP_ID[:3]}...")
            self.stdout.write(f"APP_KEY carregada com sucesso: {APP_KEY[:3]}...")
        else:
            self.stdout.write(self.style.ERROR('Não foi possível carregar o APP_ID ou APP_KEY do ficheiro .env'))
            return
        
        termo_pesquisado = options['search_term']
        
        params = {
            'app_id': APP_ID,
            'app_key': APP_KEY,
            'results_per_page': 10,
            'what': termo_pesquisado
        }

        url = "https://api.adzuna.com/v1/api/jobs/br/search/1"
        response = requests.get(url, params=params)
        
        if response.status_code == 200:
            data = response.json()

            for job in data["results"]:
                vaga_dados = {
                    'titulo': job['title'],
                    'empresa': job['company']['display_name'],
                    'descricao': job['description'],
                    'localidade': job['location']['display_name'],
                    'data_publicacao': job['created'],
                    'link': job['redirect_url']
                }

                obj, created = Vaga.objects.get_or_create(
                    link=vaga_dados['link'],
                    defaults=vaga_dados
                )

                if created:
                    self.stdout.write(self.style.SUCCESS(f"Vaga salva: {obj.titulo}"))
                else:
                    self.stdout.write(f"Vaga já existe: {obj.titulo}")
        else:
            self.stdout.write(self.style.ERROR('Falha ao buscar dados de teste.'))

        # Avisar que o comando terminou
        self.stdout.write(self.style.SUCCESS('Busca por vagas concluída.'))