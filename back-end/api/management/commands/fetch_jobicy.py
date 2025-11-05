# api/management/commands/fetch_vagas.py
from django.core.management.base import BaseCommand
from api.models import Vaga
import requests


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
        # Avisar que o comando começou
        self.stdout.write(self.style.SUCCESS('Iniciando a busca por vagas... (API Jobicy)'))

        termo_pesquisado = options['search_term']

        url = f"https://jobicy.com/api/v2/remote-jobs?count=5&geo=brazil&tag={termo_pesquisado}"
        response = requests.get(url)
        
        if response.status_code == 200:
            data = response.json()

            for job in data["jobs"]:
                vaga_dados = {
                    'titulo': job['jobTitle'],
                    'empresa': job['companyName'],
                    'descricao': job['jobDescription'],
                    'localidade': job['jobGeo'],
                    'data_publicacao': job['pubDate'],
                    'link': job['url']
                }

                if vaga_dados['localidade'] == "Brazil":
                    obj, created = Vaga.objects.get_or_create(
                        link=vaga_dados['link'],
                        defaults=vaga_dados
                    )

                    if created:
                        self.stdout.write(self.style.SUCCESS(f"Vaga salva: {obj.titulo}"))
                    else:
                        self.stdout.write(f"Vaga já existe: {obj.titulo}")
        else:
            self.stdout.write(self.style.ERROR('Falha ao buscar dados.'))

        # Avisar que o comando terminou
        self.stdout.write(self.style.SUCCESS('Busca por vagas concluída.'))