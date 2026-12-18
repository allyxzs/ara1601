.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1601 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1601 demo

grafico:
	./bin/ara1601 grafico > assets/grafico.svg

serve:
	./bin/ara1601 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1601 grafico > /tmp/ara1601-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1601-grafico-check.svg
	./bin/ara1601 demo > /dev/null
	./bin/ara1601 explore exemplo/busca.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
