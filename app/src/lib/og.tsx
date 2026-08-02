import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

/**
 * Kartu Open Graph bersama (1200×630) — dipakai OG default & per-artikel.
 *
 * Sengaja memakai font sistem: memuat font kustom di ImageResponse berarti
 * fetch berkas font tiap render dan menambah titik gagal, sementara kartu OG
 * hanya tampil di luar situs. Warna diambil dari token desain (globals.css).
 */
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const LOGO_MARK_DATA_URI =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMEAAACaCAMAAAAn1dyaAAADAFBMVEVMaXHv/P3Y8/7C5/be+v30/fzd8/73//7o+/z1/v2n6Pe92PKy6vd83fdoncSe1OlNm+K40uvI8vtWn8vV8Pp+t9ZqzPNbot2M4fSd3vKLweFerNBdvOGZx+VtqtBAreZPsOqImsFyhqUBE3EBF3UFI4EBFXICGncGHX4EHXoPOZEMLIgNMIoHIH8OM4wYnOsoab4PNo6I4f0IK4YLKYSN4/wBEW8HJ4MlZrofoO8Vm+0hXLIZSaMzg9Jt0PYTPJQqp/GT5P2Z5/2d6fwBEnYYRaAscsR21vgBFm6E4PkDEWshX7Yxf881htVTwfQVQ5wvdshdx/aC3vwVQJYwqu8rc8eJ3/kHGnw2jNs4j941idgrbcFw1PcTPZlmz/YeWK8cTaU8s/BBtvEMJYEBI31+3P2S4/kRne0jY7c6k+EipO0zrvMbT6g7l+UbVax92vojpfEJEG8GEHNhyvNIu/Qye8wtecpYxvWm5/1nyfZOvfNFt/YgUKkAGmshVayM5fU/nekbQZpWwvECGGULGHZ42PsboOwdVqUINoMQQJJgzPsgYa0bl+47sPYypOiX4PwqW61z3PFMxfMCIXR74/gVT58hTJ44rvGD3fGb5fMZnvKD5/gmrPqP2/4sfc0mbsMRnuYSmOdCk9ogm+FfwPMDLHwTSJgPLpAinOqZ7vui7/2K6v1EidFTgbILIoYubrYPnPQsZq4vhdpsz+8Zl/YBDmcYNZRiltOH2f03cb5OtPYrXrgLQIooVaUHFX5m0/w/fstUicwsrextoNpYyP4mYcFbufdLkc1FhMQrdsB10P4aldqv7P8VpvAVLIc2fsEGM3EsNXZwwf4jltJ/0/07tug4odlCeL4Lo/2Izfp8qt95yfEhkMY3ZrYlYZ5JovE8h9NSltVbjbwqk+cyRohtt/C81/WSueZBaZ05mPIDDGBIo85Eu+uCsuhDdas6k8OkwuWszfcbUpRRs+wvXYwiLllIWpAZRomXw/UBCVqs5PMFC1DK6f8jhbcFEj93iLDodtqtAAAAI3RSTlMADSdIHQkjAhQGX1xTiv6B/Ws3/i7Dqv58cqjs0ZTh++Dk0kpy9A0AAAAJcEhZcwAAA+gAAAPoAbV7UmsAACAASURBVHja7Z17XM7nH//ddd/u+5avQzJfjG0PudO5lEpOHURyCFFIW9NNMiUZk4lSKiJN05ypSMshbSN900hDlrbf2ORQGc15+JLNNtv3+3u/r+v6nO5DZd/v7/H7/rHXXRS2x/Xsfbje1/V5X9fdrt1f+kt/6S8ZklJH/yvjUihVKrVSqZbJ1CiFQqFmMjZaGZFCAR/kXytE/w3+R+L/lCdXK9Xt1DIFfqtSq/97w5fDeCxw9AqZSt6eSY7ivmlvYtLeiOjfmBiU/r81MbEwaS9XqRRqlVJpIvuvDN9EBWNXqVQWpj17de9786BIj3jdFfQz0w/G9U1r+uHnf79hKgdTKFT/sfOoVO2UCpm8Yy8Ye11dXRlRcUMJKisrq4IqB1SACgoKgi+TkuD3pKSjVF8d/YqXawSVfUhICtNCpgCmI/Dl/V/v3//p5zfMZErZf+ZMqvYwfpXctNfNR4+qvwadOzdq6pKJE0eFhhYXh4Y6OXl4zAWNHTLkrbfegs8VMcuXz/fz8wsMDAsLS0pKCgujDPv27bO1hV/sbG0PHYKPQ/3tiQYMCAkJsQKNBFlaWmo0mn79jrjFpcTFuQX8+uLFN2+A71qoFIo/OX61qr1MrTLv3Pfg3UfV1V8XA8GSc0vGTZ06dVcojN0JAGD0IASIiYGPmPnz54evAIrwoUP9AglC2AiQjY0zkYMdMNjCp4urO6h/f57EmgppIqz7BQS4WYZ8nrLw/ouf/q1Uqizkf84McrlCLTPv1e3R1wfOniUA1WCD4nOgYhT6UQZRGlFOjsiX1oCOE6U7pzukM+3llC1SAq9kovv3k/HrgM8D7qck/+tfP1so2/3JYFC2U1v0ull9YMaMT8bB6IkXoSMV8+NnsUCiIa0iRyT48QetOY4MzkgBCHYMwpWH2KsLkYyv5GQG4u92KOTI/eQX//qpq1L1J2YVBfiPzKzTo+q8qKam6Z8MOwkEiyECQKNGYQQ4eZQzDQEnWgFaDgpH9/HzS0KFBQWh/xAHcqD+A+7j4oL+E2EPDqTVajnPQWn88dWPe/XDWECLvPimq0zV7mX9SIbJuPujmz3yxn+CBOOHnTy5eOfOnUsAAuIAEU47nT59GgDGlg8pxyAmBBABwIAQLJxpLO9jsoWAxkCmAogBqJDPyQsi2XKkIBg/0cKAlGRTmE5fcgpQK1Wd+549kJc3bHzijGkzPgEN20m0ZAlGMuo0Mow9TUN5SEwMDeT584dShDACcBRfR/fxDIf2CQT2hwjB55xGShQHBkgO8B858tD9hd9YyNrJXioHydTyPgdPJl6fNj4v7/vvvx8/HhF0ADw8PPhUxABiRAB+zAJoAw6AmIAjICmIpFOizyGjplAbxFERgn4jAe3oi5+VspfJqCqFzLTvwbPR96KmT0eA74dxBEswEZ3btSsUBo8zAclEMRkxMWlp8LGJiaSjNQVBXBbFICBR4EqE85m9PUZAdjb6P5kGQP5E3LwW4OYGSRVs8PnIfW4p/3rjpUygVpn1rT7QJSo6MXrasO/zxg8DjRs2Dn7+BACTkUexBx0+SaY0nW5KE8YPBCiOADKRnYuLqwsM33VvhDYCQlhrzfKQhkYwA0jwD2AQ/cAY8K0GEEYuvP+TheJlorhrp+ou15ui8qaNj0qMJjEwbjERJCIsKjATeZBcNARS6QqWiMJRxIHoVAapaI2OFVxEM5k4E1kSaSyRph97oftoAME/JA6y6ot/tz2UlbKufW9ADo0GB8qLIkEMBDAREAJECG0I9XBiBEPIfEDzEJ9LGQLOxzYknRICxuBCEfpr7bUDhGRqyaThhQQj/RMSYF4IOJL84ieLtk4JcpVp3+8Tr0cfOJAHYTB92rRpM2aMHzYOjLAECabibECmAxLGGMRcJiUm4GaDIJwMdKoJOn5XCkAjQdcKGlIZEZGg7ufm5hZxBPJq8os3lPK2mKG9XG3aF2L4XtTZs3lRgIDjh0AgBEswEYkJ5jKCt1gepVNBYCABEBFwkYwEri0QaMQEyEB+0wQAR8qvP7dtYpbJ5N2r865fj4rK+346EEyTEkykBDQOmA0IACEIlxCMYBOyg5CLbNEErlxBJyYQe1A/HQX0S3ELSLmf3LVNMaCW9ars0uV69PTo6Bm8CcZLAEYhgJRgBS1KmRPpEjjolBTUAgNaswAvtxQ3IEh58QYU+q0CqFRdK2H8eXnTou7hbAAmGM9MwAPs0gOIgWWBlEAHQCBgPmTPExgJAjJyJktLN/g64tefla0TwExWeuD6vel5XfKmUQKxD2FBBAC7OACxEy0XO1GgvglYGiLJlJpggNSDBAA3DgCnB0Lg1s8yJSAFCVoNBLVJLwC4Ht2lS950XYKJHIAQxnRpQwAEgkBKMEJIpBwBzsc4frqmMWYBN4EAp2RggNG7hbi5/fqNqrX6VGmi6Fyd+I9716Py8vIS7zVJ45gjCNUngGTKBbKfEQJWU7gbJeCCwM0AgVvI/ZAUN5iWW3MitdK80+vXmz6CMMgjqwI9AmICYTJgBGRGphagBEEkl9qIJzOuKnKPsOfF5aIQayyNIGtKcxFP0E8T1y9uZNz9n0yVrRhBIe9Ten19ZuYlBIiKapIEsh7B2JYJOBPolHWwtokgpR2MnFnCio7/v0EgM+3UI/HelEuUYPrFaZQAy7rFbDpmsxlHwHIpvzrjCUZICQQfihALzUAqU5J29AlYJEOR5AbFdqsEsKvY52aX6zzBtGmsoOAAYHUpEMwVCPiybigXyCQKhDCwpWIWEITD12jc3Gja1LMBn02RAJacv7ZGoFab974BBJnRJA64ioj50GIKsEvfBPwCmc+lgRTAWYeA+VFEBO56kcELucdN5ER6c5ob/qM4t1YJ2qn7nO2Rdz0xOjExWkQwjIuCUboEQ1onoE7EE9jSbTviO+AhvO/T6kfTzzgBrJZbJ1Cb9M3r0iURirp7vBGYCSjBOULgRAnKaVkqrPBFBEESAjtetnTX0V6jJzZUjeHKDtwMQjqgVQK52Y3XpzdHE4IoSkCcaJzIiRgBrm4owBBaUpBUxM8GQhjYcAsDENs1zfYPgNjF1aQbcyI3OgvoRTItrxECI70f2qDFHVSVqnuXRBCsLKOjsaabPp0UdYCwk5QUyLCLzMge4jBg63suE+FWI9lotLEZEWYDS/t9YAaXdOcg3PyNSAk4coTb3j0SAPkF3BtcPG5hHH6KtilAwnchVogBM5qpon1LqdS8LyFAACCI4gjAi3bubIUgRiAgO11saWazbx/uUzj7FaxJT3eJyOZ2FTkl+CeIlJxgTLDrhf/8xb+6KuQtLAsUPbt14QCoDVgcIwEubSby85l4dSaxAdljSWKLS2ebMGcg+Oqro9q9uNtYUFFdXX1Wom466mRYVZ2qqjodfPYTbN3JlMafEsi6n5USYBwTAELAJmSnUHFhLV7c8Bt1hABDwCbQxsEBnh0crUjfu+lkjwvffglavRo/Z4MmTx44cOB+kT72+djXtwhfTOd5/Yafv93paKFSK4yW1aq+Z3UAOAK0AJ2Qd7FEZNwEgbjTyFV1NmtGkOcfycdP3vrywpnmRUyfgobPnDnz0w+INku0cvNKTls2byFaupT89tv538zMLdobeZagUph3eyCJAiDgTMCWx3RloG8CPYIRVGuc1yQd/SrCOjur6sqF5ua1J+johw9HgpmjR4/WHX4wGGXQwEGDgoMHIcAcqg0brm32KSryBYTffuvQwVxleOtLruj8+HUxATMBpNJxO/nF2S4nobCmADoECEBz6Qgs7pydv8pOSK+4deFW86oTa5v3xN+Kj7/G69sr3145htrBaRC+vL3hK+8NIG9vbx8UDB++812KVuhpamFiKKUq5bJej5sFAlZXEwBKMEriRPwehTgMJARBmJQi4MFAdsMFMMCkScs2rl0UDwDxn8Zfm3lt9LXRo78FHfuWIAgQqA1M3oMAhwpBNpz/bWnRlp49TQ2FM+wzdn+QqEfASgoMA1rVORmLY0IwFMqJIFjd+I1wtknKGfEVLK72JmdcOLNn1apV77333qRJk9aujY9/883hIAiD0atXr/4WY3r2MQjrycwWG+iL2YBZwccXtXSp78cfb+nQwVRlaItC3v2GEQK6xNchGKKfiWhdSpwnKSdnhGu2f0pKQPKmGxeaJ2zcOIEAfLEWdYJq5szVRLOpJs+eHBwczHs/1ZY5Wzj5bqEEgNDR0Baq2qIvTxDFdllYHCzmMlEov8uiG8fzuT0KXF+SxzfOWn9/y4ULNfdvXHjvx41IMAkJvvhCIDjxwUyI5A9F2rZ528ptKwVt2bJyi1iUwBeM0F4fQW3a6YYEgK+JxpFHT/w2ERKM1XWi+eHcQ5ukJD94iOastdRkW9svXJidfmvPuwCwcRUxAbUBRZh5YiZNph/iC7V527YPtxFxHDBqwQhFW5b6UmdCP9KLZrVZJzafRfHzMSNgBYVgAo+xOlt1zARYUuAzwKMRVv7+1vDLQv/sujPoQxsnEIJJOPz4+BM0DvSyKQFgDNu2wRQnjoKlvtz4i5Z27GBmYoxAZILxXGHNm8CgE80XV3V+Octzkuy0llbZ1tYpGn/rhOxbZ5q/WDZhwqo9e5DgQnz8hfgLw2cCwGgUjnvBmM1jNgfDZBAcPGbMmIFUg/YP2r8fE9EGb58NoliGUACdh1lBLx8pOQKJCWhZOlG0Ye2ks1sqIggPBwdKcnbVZsPy18pfk2K9N2HNhTNnvli2B4XJKJ6ITGkzR1/7ABLqggVYXpBZ4djAYNSgQYO4OCapiJnBRwDwLQI30ntEDgQ9Evm6ehrvRG0hICsD3HkHADtrjbWrtZUGxp9ilZ1dAolo2YQ9e85ICYCBGGE1VyGBBlICGP5KMQFD8CUEWwjBUshGHS1kegQ3RTYgiYiLY37HXTQb0F2WofNhpwtWZ4F+OTD6iuVJDlqr/u72Vtw+UHbCyTPLJvyIBLf2TMJ8imEQ/yabDhBg9QKOAFyImSCYs4IwHfDzAZR+gNCxY0dzlQECYW0jpNKdLREMGbJifvjy8KFZ4Uk50N2SZOsOe0D9++MDSkbw9ZnmjT9uXMXciETyWjKjfTnzyy9Hrx7NEYwhGjiQVEZMnA0EBJJNkeB8R8hGSgMEopUBF8eUgNtl8ZBs+Ma8BQDQBhK+fDm25zjAwz2t1n6APY+wlxBgJtqDkUwI4teyOfnL0YYJ2PAHeYts4Cuak4toKBslYGEwnqVSsrYR9olEBBgF4eBCy4EgHPoqklyys7X93d3trQfQ5/RAoE0ou9BMZgOBgNlgplECiQ3mGLTBeSSQt0BAUymN4yWsJhL5EHMijOIV9AlgVlaOjTZba8vt6g5gCNkJxZSAy6YiG3w50zDBIKkNfKSpVCDoaISAX9rorI95E0geGizHjZas8oaKJFutFrZD3fuTOOARNNlpt5on4Jy8SpjRFnGVHU1GbYmDLQZsoEegBoIo6eKMPXiaKkxnXFmKW6Vso2tFVnlWhZ27NgL2sazstYSAQwCC412av/iOVhWkNF2EAHwuGt26DbhJ2UcvDgwTCPPxMOlzG2lZSlpxQPgguaE8ycWWNBpEuPanD8j6M0eytrLWHpAQgBEWvbQNvGH8Pq0TUC/iTEARhi2m09lEgYD60IqYt7Ky0lY0ZFUAQJC7ltvPZQR8JA+wzk67cOaLHzd+sfY96kaT0AQtEhixAdTWIi9aClNaywTjDRM4cTUR+fFXgAHKKuy0Ls4SAiEMrDX2/bO7XGheuwwEAKsAoFWCNuWi1ghoJqJ77nolBSHArjT0oAaYBNxtbfGxgPuhQ4yAdT0Bwkh77X3IRmfWvreMmABX+i9pAzr8LdL5wChBFL/CFy8vdWsiNEE5EjQ0NARpXW0c3PEZtzt7RimxQoi9ldauDIq7PZPWTlq1au0ihvCyuahNNlBTAsn6eJyeBTgTlOPPv6EiyMXdwdnV3c4Vum7wUbdAwCEMsDvi0uNKc/OetWthrSzY4FPjBEbi4CUJKMA4YWUgXeI3AEBdWUW6q4ODq7sr6RsichcICIL9yAEDrNzTKy9cgLX+pEXvtcWLeBP8GRtM5wiGMRNMFK9tPGhJUT63vBx+/mUNFc574enMXlc7O3cXJs4K9hzCyJEDIlx/Te9ya8+q5vfAiSZxXtSiDYJbmw+MEeRN55YGw/jnNrQzU1hfQmuaR0MDWKAhZ+/eEQ6urs4O/d2deQCGwBGMPAT9ZW7QX1p268KePdSLSG09nFukrYYVzmSuuKYLNM4EuECD/RZcaxqygYH54GDedHEcUBuMGnXuHB0/dDU6zZ3rAY2yxQ11dQ1BLhABXNMTfcxKHlXqmoF0VWdnHwcG8KU9dIETTyzwLa7QyNoMtYP+skPY5PLesNR30Mf796/eDxsUK1f6FJ3fcv48LPjPFxXhEqe92hDBdH5xwz07O8cRnA497TTRowQ67Mrq6rLWpDscPWorIaDjlyBQghQra/+Evccbq3vcEkvYfbx2xYh+uTL5xHsnTnw4ez9CANGWzb+dL9riiwSmxgim8Stk7tnZOc6LQNC1X1xcV12yZq/dCGgbkhJIEdhj+wEh2HiQDQ3KCdl8z/X/aaOel+TV19dcvHjp0mur3lw9yJds/4IFWiPgAZZMPEee/rEwcPLIAIKyarSA3YgRdrZHpf0GAgNHgL10+Mg+xEpDuxqtraUN48ktKiF5TVS+17zC/JqL9fUXM/9xZvjHRR/P8SlqwQa6u6XgQqNGTWUNUeg/kIMqK7PS0x1GjHCGJ0wcgYuLrSECLQAQgggNPIqE8ZOeZOFhN/c8TU/32e/WLjubtuauW1dYCBQ1NTsvPVi0v8jHG0xhlGCatCGKEkwlzy+x272urK6yruJ4+poRzrb7wsL28R2MLtQKLgYIsCHTMiUiIsX/yJEQaFDG5l7ssQ4RjoBIRbp96Zf9tR5NnrnrPsvNTZ2Xmrquqaa+/rXZEBEtEkgqCiQgLcqheOKjrK6ssrS6Ij0ddtcdOAKJFTChuurZIAQIYGApKRGSpmqwhtDcKxX7o4CEhIzMwtRcT0fH3SDHwan5F+svDYewboVAqCgYAYZyGWSgurrKypz0oCQ7Bwd8TmlzVCCwZQQuYgJ7RsB+2ho3a7qFQU6tWMEfa6BDFluLrCytSLes0HJKvtYkJ6RF16Tm5uYiwO5cT7BFfn19MzxwM0YwTVghk5KIeBEwLPYoO1lXV11XVZezBh7wBWHDxFH4dBDat2gLmg7BAK4x3EokHDFtitKQkYpeXPcy90pOLojKz811pAiOnocPEyu8NrCop2lHedsIyHP8iaEHTpZVVteV1lWsscEn3TB+Z9oyIWoCtGUErhIC0tWeEmIl6eXiW9L8JS9d+QckrJne5AihDF4UGen52eHDkY6YXPfsh41TQwTTpolbM0lFAR/YZn2ysrq6tLQyZ40z9A05k8eUR3kCvvODILjSdlJKEBJCELh2NOxF0JCzHXH9Fi6MgzNbkpe+3MKmN32GOgz67LPLhw977obUejG+Y2dzuUyP4IBkNiMEEwkBCYDqqlJwIZugIOJBR7leXn0rAIJQYoegFVhHnTVuxy/09xeNsBWCuJFh09dxBPS3yFTH/Jr6S/AwTfeRphoJZgiZiFR1oDIGUFlVmRPEOpHD+C5MvplUHAqMgK5zQvgtSGCg/fkLF7IDEnELjSiOvqC1IoyaQCDwhMSUn1//SkczmVrnOVpXJGDrY2YCIojg6srK0qulFc6kidQmLMyPEDgc561gJ0XQWycMsCbhYA0EGK0kDmB4ca1K4xdNbLAuMhIR1m3dCokpcve8+gcdOujsOhIC3gRsfQy/nTx5EsdfWVVacdSP9uPTrgln5+NfQWVEEexECLaidYKWikX05yFWWEtY0vyJh4YspU1GI3WkCUjYFF24O3crnQ7WgSChRkZGptY8foWc2dQjGD9e1JOGCAhQXVl682FpzogkOBpEzwbZIMHxr447O+sR2LqIWqsNEUBCspKeNxBJh0FzJGFTYv7u3FSaTSGrrnPMjdx62DMXjGBuYiCSZ8zAM0PUBosnfv31yQMToQyqLK26WtoQZOO3fGggPZ7FN+WL4oDrSuZqo/5s40IrPi5kJR08nQNE6ZN+E0cOaI6El5X/kOswo9V6eq5zxHmZzM2eYIrcmscddGzAE/A2wMN/ZTdugAWqHlaVpK9Zvpw7XzZiBH9MzhABW+fo7H+RnGrwsId4AsDeUkYABtForT0S81NhJkAHwtE7Mm9yzK//u4H54IAwGSxejADVBypLS8ECVx89T89ZHhY2P1CM4OwsiWS+M5whRBhAsDKEoEfAdQ/GabR2S6ILHWt5AmaDz9YNhmxkYoiALJEJAQmAs6XVpVVVDx/WPc+pyIEY4AjCxEYQrMATuDKCCN3qwqAVdLr1OQLokdVoC6Y1zcsVEXjiJyV41UKtk4wgkj+BE6S0qqMRjCEAAJXP4ch0UODy8LBAqRFsnHXyaYsEA8jc3CIBpaBdnG7QEKAdG90UiwSelMDTMzLS0fMzQtDb3BABnnki+6UUoLT0atXVXyqfwyPKoMCh4RjIkkgQm4GtEyiBqw4Bvw2pg2CQgJ5KA4CFGrud0fmxUBFFigigPPrss62EoJ0RgvHDvieTQCUJgYdVOXuz4HRWuF9QQXggY+AJbHQTKrdaEwjECK2d+YByqR89U0cOlGrmRzflz4uMJEaAudiRJ/CsudjbXKFH8D09eDb++wMHDpDxA8AvV58+zbLBh92BgQUFZPxcD5cIQRzM3HpTSmCvQ2DVAkECJYCjH7vW1+QOrt1dC8NGAMd1iMAR6PW3MBuABYCgmhjg4dVfHt5Nz8linTeUgPTRBUn9SDqp0RZxw5FMCcSTmEY4+oH97Ro0wZEU/5Qj97+yiWoqdHSMRAFBbq6nQJB/8YGJWmWIYPx4ADjLkujVX+48el6Rs2b5UNL5QQHC/izBgLYT+B/xv2+v9Z/YVKhLwLwI5oNX2+sQEC8i44cj+VAGlSLALwefP4VmFT++A423ARy4xFOj/PlvUXXH9l70CQa0gYCej4WzZ2622oJEMAFxfYJARKL6M5zR/iZXyvQIOIAbNIZ/eVL6/HlWQcEKP3ZIyy/QT0LAI0gmZqFJv9VINk7gZm9tE3WvcOtWNmwYeK4jswHkpcKa+g663b+Yi2ZgDKMLVZU+fHj1yZOqpxU5m9LC4czuUP7QNEcQxBPY6ExrolPIOjvZepGsQwD1BCEAE0RYwVZR4TpK4MmMkItfOBKCi/WmBgkA4MYNkoTu3Llz+86zpyvSCgrSVuCZY44hMJAdsxEI+FNzujt4rrrrBBGBlSEbUAB/OPsU4L7rHowfCKCipgi5xKOgsgACCGRzQwTTD1QCACbRh3d+eXLn4POKoTFpBWkZBXoEBboE0vqIJ9DZyBYTWBknWLjQfmT5vabtkUBAFgUknCGYkQAru8L8i6/rHewCgrN5Z2/QEAALPLl983lFeHn4prmb1mRwRuBOFwQxI4gIhFBABlcuFA715w9vtYGAmSAuxa28yyex22upDRhBrqfnYQDIzy9EG7zaXtVOb4UDOai0qgdm0X/+88ntqopyPHwPCg/ftEk4gL+GnF9HALEB6EkPW0k64m9EOMStD7hMxPYXLTkQK0us6fz9swOO+C88EpBiX54XXVhbWxvpyMkT4+Dw5cu7L168CDtI8/7oqXtUWakwO9itG4ZA1cM7d/75z9/v3E0bMhYJwpEAGPz4A/g4frLm5z2Jj2V6IQJgkCsRuDsROC/iT8PqHAHEn74lHs05khBwJCDE3ros7/o9x9ra3SICTwlB/mNz3WZHpczsZicc/9WHDwHgyZODz9NikGA5QSBWGLqpINBvKEwPfmAB0phMNr+40oh3ITtuQnB3cRE9UGBLTq3IkciOZAjdkSQ6otH6JxQMS0zMLCwcPDjV0TFVTBB5+XIubHjlO+aCE+k1qSkoAcQwmODJ7zd/yEqD9psVacwKtKcXyyPcL2LBAHsXYXyBZCOem1kku0gesGlForaQnDmztLLuF2Lpn74rKh/22ncPHjwYZ2SBAHLp4cO5+TX5jo6F9X9rr9vriDboW0oAMAggkTZkDZlPTzmRVkC+H5PMCjQViXyIGkE8YtBeGLe2vzBgIYiZC3Hx7GYJe8LwpwP6uc+dnl+4vXb37trYwqamQqkXeR6G2gK+Xpf/uGN7/esRzDr1ZQC3bz9pbCzZhL0fKwQG0hjuB2bI8RNdR0Fv+LE5TjiOp+tIh0icW7ncxN854+avdXcO7RLV5BW7G4K4NrWwSdcGpMCGva/Ci930rxxQwpHM7lBI/JMAlD7PcNq0IqsCAGKWC5cgDF2eUxDE7iQSKT1dd+h79aRtUfhA2maT0+Lr0VH31sfuJgS7UwcP1omD3Px8jObD+Y976TctKxWmb/QiBLdvgw8VbxrilFaBN2nErBAAcjCXppVUn+1hQDdEoseEDvA6qSd6fUfZqDKyOe40Ee7FiE683uTlBUsar3mpsbG1qbWpuY5SGwBBJCE420HVrr3+sdg3ut/5hRA8uduYAa10GRUV5W/Nj1kxf37aivCCgpy0nIKnJTduXblCT2sMHHiMtOp+S/Ul0wWJzkj1D5GuX4cPQdjrmjlvXuxgTqmAABLZIBLCeDsAbK1/xVymf6pLYd69F8zET27f/v0gJXirogJuQIButLS0gk1ZJU+Pp1Vf2bHBewcOGzoJFixYQJ7Kz5xJn9F/Gs+0h+rMnjNnJkyAxqJ33333faJZs94GffT2R6ApU96ZMmVK5muZoMRMonmgWiCILRxcSBEEglRKALtfxIl6ytUqgwSYhW7/fvWHxowMbKZLq8BQJhfKpD19XlIFJzPgB39s8sD9C1C09f6DmZ/OxINBn77JHXSCTigqMn5CQBhmUYK33z71DurUqVNTTp3KzITPAIUsEAAACnFJREFUKWT0qNhYRMDxFzIGsQ0ca2JzDx+ure9tYugiIIVFrz4wkd3+HXwIbheDDpaMDGjqJRPC08bjT7uB82wgPfbYAMFOPHAQoOFvUhEEaFAGTaBiEO+LIN55+x2OggjGfir2FAw/lvgRdSV4BFsotQGk0su5kfP+6KwyYAK48rBPZ7AA+FBjMbsfLQO7kgGg8enTR7d8fY9d20w6NgZu/gAs8CFnhZloBDL+RdQMOPhVbPhnzixb1tzMuf77dPwfEYkJTnmdivXaXrsdxo+uVFurS8BskBt5OTe1vreFwbuYgKArAtx5Wvx1WkZGVkbGEDh+DHfipG162nj2WNGxaz5FgzgTYMv97AWrV5MwEFmAEKxaxBsAXGlZ87J/LGsmw+ds8NHb60kocARep7xAxABEjIC6kdgGkbnbcz0L/+hg+H4+mQkhuP2o0WNXzNiMrKyMIRAL0BC46Wnx2Q07jgUPgkMO2JceDAzYTTNbBAFt4ORgCu9FkxjEKs6HpF60fv16wYsgor0oAhcN83D0W+GlEweRnodzt17sLZcZPOKraN/VzOz27zcbi+fG7AIbZIEJsLLLSCvp4btjBwKs3E8OagQDwGzMRt9i8z2xAqQiGD3kIRbKnBE2biQAPwLALCGSmQsxgilIkEkYvODnzxMgQyqdlT05ba/Znv9HRyNHM5WmZmZdcSoozijOyJhbDnekQSyXZDxtvAUAc+BnD+1X5IwGnDVZQGwAkcAIkAG9KJ5AYIu4KI6JBdCFBIa3mQ3ewZTK2QCswCwwb3AquhACQCiQtWauJ6yYsbB73F1l7Jy4qmtXs987NZaMwtu55uJFdRALGU9Lbm3Y4T1n5UpsQkSCMXhYhhAwAGIDgWBRvC6BMCPMmsUzrCeGmMIIpngBRCzaQPAicCEeAB6Kw68AcOqPbqZGnAiueuja1fyXZ41lc504AgRo7OFbdGyOiIAc95k8ecEYMiesXsCCGQk+JQiTWBxICd6VEHzECHRs4CW1ASIMRgDHmnzYODp8+XDupcd9VMZu5lMpzUzNbj4tGxUjImh8ehYKCJ9giQ0AYfIC5kUL+HTEe1H8IiGQJwiTGm8EQzbwMmyDVAqQWpifn1+TCwT5f7xiLlcqjJ0RNzft3lgyMXSsB1w5SeIAAOquLL1yzJe3wUDeBmOoG0mNwAKB5SJ9I8wSjGDQBjpxAL+g62yF58cXL9Y4Xr68tR58yNzoIXGVvPNd8CHoAvGA+zIpQSMEgY/PZgDQscFkFgiCEYYThJYJRIHQgg0G8zYgFtiKBDU18DjtcA0sbFTGT+qrVG88Kw4dO3Xx6WJKMDej8fGODdeKigQCwQY8wurRLJiHYxwMZ8mopUCYJRC0EgfUh3BC2707FSgu9VKp5Erjl/DJDt4tdpo69fSuUCQohwsPG69t8An28Vn5sUEbMCPA+EdzgTC8BYJ3DRBIbABG0IkDIMDawhEegcBD8PoH3eUmauNXIyoVqj7PSpywocspI6uk7K2xE58+hpZPjAEU1ENCMoLjbyICIRCQYJGUYJl4Vta3wTt8MuWsEEutQLQ9thBX9rBHcTm1/nFfuPFW3eKVyl3vlkwce3rqaYyD0HKPuY23vMm5NhHBQH2C1ToEEhusWiaqK2aJCdaLCTiEefNofcStciAEMjPzU2vJoqCTykLR8q0tMvM3ntV5AAE0Bc4tdwrd9PUxbwYwZ+UggzaYLQmE4W8iRTxfX2Nlx7wIGWa9O0uP4CMJAPEjsQ2Q4FJNLhBEQjlk3sqFy3DOveuzR3Whp3dxBD2KKMEcYgIkCB5onGAmAhgiWLVM8CN9G7yjiyC2weDBMBPkQ41dCHvVJgq5orVLvNr/GxA8ps7FkxIexY3XfJAA7l0YtJKsCwbp20C01qRGkFSndKXGAfwotcH6jwwCSGzgCB+pXl759Y+7mcPj49auIVPAOfFnzxpCR2WM8nCCXFq9Y443dtHTKDBog8k6bgQM8foEfHknsYGEgEOYJ7FBquPg2K1bYwGgk9xEoZa14W5oVXeY1ELxIu7THhk9NiCBoIFCbcoTIMJq8YKf2YBV2EiwbJVAwNtg/XpuiaBjg9h5XoINoE32Mm6VPuiuMmnTjdeKdhbyg8/KiifO3eWxKzStytcHW+jRkYj46hrrbCSYTAkWwOHE0V9SAlzy82sEfsHPp6NZokl5vXhKA8GiH/MQt1QjdVFsbuT2rTCRyc3VKnnbbjaVdb57t3jurqljd52D6cx3g7c3vfqCUODZhjnBUOoFB8MHOdU9m1TYeJkMiAIwBjgwsYchkCkB15ngRD9+N+vt7wjCd9ysfAp3LC5lXrp0KXM7yMuL7L0UOsLOXWosPDDr3RNWlW29IFclh2mt8cDccXCPcuMOn83kHMOcDTSe4fA/nH8O5oU1NjelMS/ix0/3XPZIbCCZk6G4+45lI7LUpFtGXtu3gyPFwtZ7IcQDbDzmX3zc3VQlVyvafkk0XLwBy7TQubvOZXzrDecv9m/bv23l/pX7twka8+G2Dz+cLN5tIfr0A9gzAq1dO2ntF1QTNq7CA43LNm58l9/2en/9++uZ3lm/fjuVF7686E8f57R1MBs77p536tIfD3rCmzm8zJsHKNvDNUbPSooz5hYXe/sM4gaO6Yh9+SG+eOkCnDhBL6RgCHgeExne3cgI/kER3ucRgOGd7Zy8wJkwGOBLT8d5mflQCUExKpOpXu7tGhTyXncbG8pKSpAAxN/CQ2a2leTM0jZ4wfjHzMZQxgU/hsEJjARSV8TD+Tmy1BTFwTLBi5gfgRe9Bi/cgPRiBBgLsbFQQ2zfPu/ixQe9O5qAX7/0lfWwJdkHdk5LHl05RudkcoMQBDMp8vBmFVJgoyYLG79055cGgmT7FIJB2PT9EfUdr9eIMvn6egraAPy/Nrcw89Lj3p3N4W1QlOo/864ZarN///Ds5lL+Eh5ewRKxayZEDNdYMhIAyAYwIThDCb77ThcBfJ8lVBIGmEzfxvFbyNTmbbhT1kiFZNLr7rOeHbaIBg/m4BMRNQA9QrYZs9ECYVr+lFSnZKVGLMCvEgAAKgsxw6nv6P6jMPwpmRjMly49frUzPKtUw93zf/rNP5Qqsz59unbt0KEDuI83HmvbL05H4vtuRLu/uG0nimMSyTQXbRTSEQtjkkj5GH7Hi0xpOPzHD17tZW4hl/1nbwMEm0oqudy8a0+mv6P+1qJeEYuDwFDGbPQj0yyCsF5IqNtJPoWlGv7kUQ969+pgDu+zI/tP38oHb+pXKixMTTt2AIzOHASq59+Fr3W5JBivvPrKqzp6/dXXJXqNCUYO6ta7V0/T9ioVvo3Rf+O9iGQqBQS13MLctKMZMHRuQX049eLUXaq+RL15cRfwPXhAR967b/c+nTuam5jAOxGp5Ir/3htJqaHdQoHvRUQEb6CkMiA5/IVKTt9fSS6S6E2STCR/Jn5LJQsLfAMl/B/L8P8BKaS9TPn/4p224C2pJO9KpeS+oH+mIN/D+1fh3yj5vxT+ncqIwF/wUyZXsX/6v/M2XnorD/q+W7p/yv7sf+kNyP7SX/pL/5/0fwFLOTvFQU1myQAAAABJRU5ErkJggg==";

const NAVY = "#0a1b36";
const BRAND = "#1b63ff";
const INK_ON_NAVY = "#c3d2ea";

export function renderOgImage({
  title,
  eyebrow,
  footer = site.legalName,
}: {
  title: string;
  eyebrow?: string;
  footer?: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: NAVY,
          backgroundImage: `radial-gradient(60% 70% at 20% 0%, rgba(27,99,255,0.45), transparent 70%)`,
          padding: 72,
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        {/* Logo mark + wordmark. ImageResponse renders via Satori, not the
            DOM, so next/image can't be used here — a plain <img> with an
            inlined data URI is the supported way to draw a raster asset. */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={LOGO_MARK_DATA_URI}
            alt=""
            width={70}
            height={56}
            style={{ display: "flex" }}
          />
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }}>{site.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {eyebrow ? (
            <div
              style={{
                display: "flex",
                fontSize: 26,
                fontWeight: 600,
                color: BRAND,
                textTransform: "uppercase",
                letterSpacing: 2,
                marginBottom: 20,
              }}
            >
              {eyebrow}
            </div>
          ) : null}
          <div
            style={{
              display: "flex",
              fontSize: title.length > 60 ? 60 : 72,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: -2,
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 24,
            color: INK_ON_NAVY,
          }}
        >
          <div style={{ display: "flex" }}>{footer}</div>
          <div style={{ display: "flex" }}>Tersedia di Google Play</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
